import mongoose from 'mongoose';
import { VirtualTour } from '../models/VirtualTour.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockVirtualTours, saveMockStore } from '../utils/mockStore.js';

export const getVirtualTours = async (req, res) => {
  try {
    const { includeInactive } = req.query;

    if (mongoose.connection.readyState !== 1) {
      let tours = [...mockVirtualTours];
      if (includeInactive !== 'true') {
        tours = tours.filter((t) => t.isActive !== false);
      }
      return res.json({ success: true, count: tours.length, virtualTours: tours });
    }

    const query = {};
    if (includeInactive !== 'true' || !req.user || req.user.role !== 'admin') {
      query.isActive = true;
    }

    let virtualTours = await VirtualTour.find(query)
      .populate('heritageRecordId', 'title slug recordType')
      .sort({ order: 1, createdAt: -1 });

    // If Atlas has no tours yet, initialize Atlas with initial tours
    if (virtualTours.length === 0 && mockVirtualTours.length > 0) {
      try {
        const toursToInsert = mockVirtualTours.map((t) => {
          const copy = { ...t };
          delete copy._id;
          delete copy.id;
          return copy;
        });
        await VirtualTour.insertMany(toursToInsert);
        virtualTours = await VirtualTour.find(query)
          .populate('heritageRecordId', 'title slug recordType')
          .sort({ order: 1, createdAt: -1 });
      } catch (insertErr) {
        console.warn('[VirtualTour] Auto-population notice:', insertErr.message);
      }
    }

    // Sync any newly found DB tours to memory/disk backup
    if (virtualTours.length > 0) {
      for (const vt of virtualTours) {
        const idx = mockVirtualTours.findIndex((m) => m.slug === vt.slug || m._id?.toString() === vt._id?.toString());
        if (idx === -1) {
          mockVirtualTours.unshift(vt.toObject());
        }
      }
      saveMockStore();
    }

    return res.json({
      success: true,
      count: virtualTours.length,
      virtualTours,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getVirtualTourByIdOrSlug = async (req, res) => {
  try {
    const { idOrSlug } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const tour = mockVirtualTours.find(
        (t) => t.slug === idOrSlug.toLowerCase() || t._id === idOrSlug || t.id === idOrSlug
      );
      if (!tour) {
        return res.status(404).json({ success: false, message: '360° Virtual tour not found.' });
      }
      return res.json({ success: true, virtualTour: tour });
    }

    const isId = idOrSlug.match(/^[0-9a-fA-F]{24}$/);
    const query = isId ? { _id: idOrSlug } : { slug: idOrSlug.toLowerCase() };

    const virtualTour = await VirtualTour.findOne(query).populate(
      'heritageRecordId',
      'title slug thumbnailUrl'
    );

    if (!virtualTour) {
      return res.status(404).json({ success: false, message: '360° Virtual tour not found.' });
    }

    return res.json({ success: true, virtualTour });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const createVirtualTour = async (req, res) => {
  try {
    const {
      title,
      slug,
      region,
      imageUrl,
      thumbnailUrl,
      description,
      hotspots,
      heritageRecordId,
      order,
      isFeatured,
      isActive = true,
    } = req.body;

    const titleEn = typeof title === 'object' ? title.en : title;
    if (!titleEn) {
      return res.status(400).json({ success: false, message: 'Tour title (English) is required.' });
    }

    if (!imageUrl) {
      return res.status(400).json({ success: false, message: '360° Panorama Image URL is required.' });
    }

    // Auto-generate slug
    const baseSlug = slug || titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    let uniqueSlug = baseSlug;
    let counter = 1;
    if (mongoose.connection.readyState === 1) {
      while (await VirtualTour.findOne({ slug: uniqueSlug })) {
        uniqueSlug = `${baseSlug}-${counter}`;
        counter++;
      }
    }

    const normalizedTitle = typeof title === 'object' ? title : { en: title, om: '', am: '' };
    const normalizedDescription = typeof description === 'object' ? description : { en: description || '', om: '', am: '' };

    const newTourData = {
      title: normalizedTitle,
      slug: uniqueSlug,
      region: region || 'Ethiopia',
      imageUrl,
      thumbnailUrl: thumbnailUrl || imageUrl,
      description: normalizedDescription,
      hotspots: Array.isArray(hotspots) ? hotspots : [],
      heritageRecordId: heritageRecordId || null,
      order: Number(order) || 0,
      isFeatured: !!isFeatured,
      isActive: isActive !== false,
      createdBy: mongoose.Types.ObjectId.isValid(req.user?._id) ? req.user._id : null,
    };

    if (mongoose.connection.readyState !== 1) {
      const mockTour = {
        _id: `tour_${Date.now()}`,
        id: uniqueSlug,
        ...newTourData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockVirtualTours.unshift(mockTour);
      saveMockStore();
      return res.status(201).json({
        success: true,
        message: '360° Virtual Tour created and published successfully.',
        virtualTour: mockTour,
      });
    }

    const virtualTour = await VirtualTour.create(newTourData);

    // Also mirror to memory and disk cache for instant availability
    mockVirtualTours.unshift(virtualTour.toObject());
    saveMockStore();

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'VIRTUAL_TOUR_CREATE',
      targetCollection: 'virtualTours',
      targetId: virtualTour._id,
      newValues: { title: virtualTour.title.en, slug: virtualTour.slug },
    });

    return res.status(201).json({
      success: true,
      message: '360° Virtual Tour created and published successfully.',
      virtualTour,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateVirtualTour = async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const tourIndex = mockVirtualTours.findIndex((t) => t._id === id || t.id === id);
      if (tourIndex === -1) {
        return res.status(404).json({ success: false, message: 'Virtual tour not found.' });
      }
      mockVirtualTours[tourIndex] = { ...mockVirtualTours[tourIndex], ...req.body, updatedAt: new Date() };
      saveMockStore();
      return res.json({
        success: true,
        message: '360° Virtual Tour updated successfully.',
        virtualTour: mockVirtualTours[tourIndex],
      });
    }

    const tour = await VirtualTour.findById(id);
    if (!tour) {
      return res.status(404).json({ success: false, message: '360° Virtual tour not found.' });
    }

    const previousValues = tour.toObject();
    Object.assign(tour, req.body);
    await tour.save();

    // Mirror to mockStore & disk
    const mockIdx = mockVirtualTours.findIndex((t) => t._id?.toString() === id || t.id === id);
    if (mockIdx !== -1) {
      mockVirtualTours[mockIdx] = tour.toObject();
    } else {
      mockVirtualTours.unshift(tour.toObject());
    }
    saveMockStore();

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'VIRTUAL_TOUR_UPDATE',
      targetCollection: 'virtualTours',
      targetId: tour._id,
      previousValues,
      newValues: req.body,
    });

    return res.json({
      success: true,
      message: '360° Virtual Tour updated successfully.',
      virtualTour: tour,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteVirtualTour = async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const tourIndex = mockVirtualTours.findIndex((t) => t._id === id || t.id === id);
      if (tourIndex !== -1) {
        mockVirtualTours.splice(tourIndex, 1);
        saveMockStore();
      }
      return res.json({ success: true, message: '360° Virtual Tour deleted successfully.' });
    }

    const tour = await VirtualTour.findById(id);
    if (!tour) {
      return res.status(404).json({ success: false, message: '360° Virtual tour not found.' });
    }

    await VirtualTour.findByIdAndDelete(id);

    const mockIdx = mockVirtualTours.findIndex((t) => t._id?.toString() === id || t.id === id);
    if (mockIdx !== -1) {
      mockVirtualTours.splice(mockIdx, 1);
      saveMockStore();
    }

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'VIRTUAL_TOUR_DELETE',
      targetCollection: 'virtualTours',
      targetId: id,
      previousValues: { title: tour.title?.en, slug: tour.slug },
    });

    return res.json({ success: true, message: '360° Virtual Tour deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


import mongoose from 'mongoose';
import { HeritageRecord } from '../models/HeritageRecord.js';
import { Category } from '../models/Category.js';
import { Region } from '../models/Region.js';
import { Bookmark } from '../models/Bookmark.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockHeritageRecords, saveMockStore } from '../utils/mockStore.js';

export const getHeritageRecords = async (req, res) => {
  try {
    const {
      search,
      category,
      region,
      recordType,
      featured,
      hasLocation,
      hasVirtualTour,
      status,
      page = 1,
      limit = 24,
      sort = '-publishedAt',
    } = req.query;

    if (mongoose.connection.readyState !== 1) {
      let filtered = [...mockHeritageRecords];
      if (!req.user || req.user.role === 'user') {
        filtered = filtered.filter((r) => (r.publicationStatus || 'published') === 'published');
      } else if (status) {
        filtered = filtered.filter((r) => (r.publicationStatus || 'published') === status);
      }
      if (featured !== undefined) {
        filtered = filtered.filter((r) => r.featured === (featured === 'true' || featured === true));
      }
      if (recordType) {
        filtered = filtered.filter((r) => r.recordType === recordType);
      }
      if (hasLocation === 'true') {
        filtered = filtered.filter((r) => r.location && r.location.latitude);
      }
      if (hasVirtualTour === 'true') {
        filtered = filtered.filter((r) => r.panoramaUrl);
      }
      if (category) {
        filtered = filtered.filter(
          (r) =>
            r.categoryId?.slug === category ||
            r.categoryId?._id === category ||
            r.categoryId === category ||
            r.recordType?.replace('_', '-') === category.replace('_', '-')
        );
      }
      if (region) {
        filtered = filtered.filter(
          (r) =>
            r.regionId?.regionCode === region ||
            r.regionId?._id === region ||
            r.location?.region?.toLowerCase() === region.toLowerCase()
        );
      }
      if (search) {
        const s = search.toLowerCase();
        filtered = filtered.filter(
          (r) =>
            r.title?.en?.toLowerCase().includes(s) ||
            r.title?.om?.toLowerCase().includes(s) ||
            r.title?.am?.toLowerCase().includes(s) ||
            r.summary?.en?.toLowerCase().includes(s)
        );
      }
      return res.json({
        success: true,
        records: filtered,
        pagination: { total: filtered.length, page: 1, pages: 1, limit: Number(limit) },
      });
    }

    const query = {};

    // Public visibility vs Admin/Contributor view
    if (!req.user || req.user.role === 'user') {
      query.publicationStatus = 'published';
      query.visibility = 'public';
    } else if (status) {
      query.publicationStatus = status;
    }

    if (featured !== undefined) {
      query.featured = featured === 'true' || featured === true;
    }

    if (recordType) {
      query.recordType = recordType;
    }

    if (hasLocation === 'true') {
      query['location.latitude'] = { $exists: true, $ne: 0 };
      query['location.longitude'] = { $exists: true, $ne: 0 };
    }

    if (hasVirtualTour === 'true') {
      query.panoramaUrl = { $exists: true, $ne: '' };
    }

    // Category filter by slug, id, or recordType
    if (category) {
      const typeMapping = {
        'historical-places': 'historical_site',
        'cultures-traditions': 'culture_tradition',
        'food-coffee': 'food_coffee',
        'music-arts': 'music_arts',
        'festivals': 'festival',
        'arts-crafts': 'arts_crafts',
        'languages-literature': 'language_literature',
        'oral-history': 'oral_history',
      };
      const mappedRecordType = typeMapping[category.toLowerCase()];

      if (category.match(/^[0-9a-fA-F]{24}$/)) {
        query.categoryId = category;
      } else {
        const cat = await Category.findOne({ slug: category.toLowerCase() });
        if (cat && mappedRecordType) {
          query.$or = [{ categoryId: cat._id }, { recordType: mappedRecordType }];
        } else if (cat) {
          query.categoryId = cat._id;
        } else if (mappedRecordType) {
          query.recordType = mappedRecordType;
        }
      }
    }

    // Region filter by code, id, or name
    if (region) {
      if (region.match(/^[0-9a-fA-F]{24}$/)) {
        query.regionId = region;
      } else {
        const reg = await Region.findOne({ regionCode: region.toUpperCase() });
        if (reg) {
          query.$or = [
            { regionId: reg._id },
            { 'location.region': new RegExp(region, 'i') },
          ];
        } else {
          query['location.region'] = new RegExp(region, 'i');
        }
      }
    }

    // Multilingual Search
    if (search) {
      const sRegex = new RegExp(search, 'i');
      const searchConditions = [
        { 'title.en': sRegex },
        { 'title.am': sRegex },
        { 'title.om': sRegex },
        { 'summary.en': sRegex },
        { 'summary.am': sRegex },
        { 'summary.om': sRegex },
        { associatedCommunities: sRegex },
        { 'location.city': sRegex },
        { 'location.zone': sRegex },
      ];
      if (query.$or) {
        query.$and = [{ $or: query.$or }, { $or: searchConditions }];
        delete query.$or;
      } else {
        query.$or = searchConditions;
      }
    }

    const skip = (Number(page) - 1) * Number(limit);
    const records = await HeritageRecord.find(query)
      .populate('categoryId', 'name slug icon')
      .populate('regionId', 'name regionCode geographicInformation')
      .populate('contributorId', 'fullName email')
      .populate('institutionId', 'institutionName')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    const total = await HeritageRecord.countDocuments(query);

    return res.json({
      success: true,
      records,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        limit: Number(limit),
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getFeaturedHeritage = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      let featured = mockHeritageRecords.filter((r) => r.featured);
      if (featured.length === 0) {
        featured = mockHeritageRecords.filter(
          (r) => r.publicationStatus === 'published' || !r.publicationStatus
        );
      }
      return res.json({ success: true, records: featured.slice(0, 8) });
    }

    let featured = await HeritageRecord.find({
      publicationStatus: 'published',
      visibility: 'public',
      featured: true,
    })
      .populate('categoryId', 'name slug icon')
      .populate('regionId', 'name regionCode')
      .sort('-publishedAt')
      .limit(8);

    // If fewer than 6 records are explicitly featured, supplement with newest published records
    if (featured.length < 6) {
      const existingIds = featured.map((r) => r._id);
      const additional = await HeritageRecord.find({
        _id: { $nin: existingIds },
        publicationStatus: 'published',
        visibility: 'public',
      })
        .populate('categoryId', 'name slug icon')
        .populate('regionId', 'name regionCode')
        .sort('-publishedAt')
        .limit(8 - featured.length);

      featured = [...featured, ...additional];
    }

    return res.json({ success: true, records: featured });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getHeritageBySlugOrId = async (req, res) => {
  try {
    const { slugOrId } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const record = mockHeritageRecords.find(
        (r) => r.slug === slugOrId.toLowerCase() || r._id === slugOrId
      );
      if (!record) {
        return res.status(404).json({ success: false, message: 'Heritage record not found.' });
      }
      return res.json({ success: true, record });
    }

    const isId = slugOrId.match(/^[0-9a-fA-F]{24}$/);
    const query = isId ? { _id: slugOrId } : { slug: slugOrId.toLowerCase() };

    const record = await HeritageRecord.findOne(query)
      .populate('categoryId', 'name slug icon')
      .populate('regionId', 'name regionCode geographicInformation')
      .populate('contributorId', 'fullName email')
      .populate('institutionId', 'institutionName website')
      .populate('mediaIds');

    if (!record) {
      return res.status(404).json({ success: false, message: 'Heritage record not found.' });
    }

    // Access control: if not published, only admin or creator can view
    if (record.publicationStatus !== 'published') {
      if (!req.user || (req.user.role !== 'admin' && record.contributorId?._id?.toString() !== req.user._id?.toString())) {
        return res.status(403).json({ success: false, message: 'This record is awaiting review and not publicly viewable.' });
      }
    }

    // Increment views asynchronously
    HeritageRecord.updateOne({ _id: record._id }, { $inc: { viewsCount: 1 } }).exec();

    return res.json({ success: true, record });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const createHeritageRecord = async (req, res) => {
  try {
    const {
      title,
      slug,
      recordType,
      categoryId,
      regionId,
      summary,
      descriptions,
      historicalBackground,
      location,
      associatedCommunities,
      mediaIds,
      thumbnailUrl,
      panoramaUrl,
      audioUrl,
      videoUrl,
      references,
      visitingInfo,
      conservationStatus,
      featured,
      institutionId,
      galleryPhotos,
      architecturalDetails,
      culturalSignificance,
    } = req.body;

    if (!title?.en) {
      return res.status(400).json({ success: false, message: 'Record title in English is required.' });
    }

    if (!categoryId || !regionId) {
      return res.status(400).json({ success: false, message: 'Category and Region are required.' });
    }

    // Auto-generate slug if not provided
    const baseSlug = (slug || title.en || `heritage-${Date.now()}`)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `heritage-${Date.now()}`;
    let uniqueSlug = baseSlug;

    if (mongoose.connection.readyState === 1) {
      let counter = 1;
      while (await HeritageRecord.findOne({ slug: uniqueSlug })) {
        uniqueSlug = `${baseSlug}-${counter}`;
        counter++;
      }
    } else {
      let counter = 1;
      while (mockHeritageRecords.some((m) => m.slug === uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${counter}`;
        counter++;
      }
    }

    const isDirectPublish = req.user.role === 'admin';

    const recordPayload = {
      title,
      slug: uniqueSlug,
      recordType: recordType || 'historical_site',
      categoryId,
      regionId,
      summary: summary || { en: '', om: '', am: '' },
      descriptions: descriptions || { en: '', om: '', am: '' },
      historicalBackground: historicalBackground || { en: '', om: '', am: '' },
      architecturalDetails: architecturalDetails || { en: '', om: '', am: '' },
      culturalSignificance: culturalSignificance || { en: '', om: '', am: '' },
      location: location || { region: '', zone: '', woreda: '', city: '', specificLocality: '', latitude: 9.0, longitude: 38.7 },
      associatedCommunities: associatedCommunities || [],
      mediaIds: mediaIds || [],
      thumbnailUrl: thumbnailUrl || '',
      galleryPhotos: galleryPhotos || [],
      panoramaUrl: panoramaUrl || '',
      audioUrl: audioUrl || '',
      videoUrl: videoUrl || '',
      references: references || [],
      visitingInfo: visitingInfo || {},
      conservationStatus: conservationStatus || {},
      contributorId: req.user._id,
      institutionId: institutionId || null,
      verificationStatus: isDirectPublish ? 'verified' : 'pending',
      publicationStatus: isDirectPublish ? 'published' : 'pending_review',
      featured: req.user.role === 'admin' ? !!featured : false,
      publishedAt: isDirectPublish ? new Date() : null,
    };

    let record = null;
    if (mongoose.connection.readyState === 1) {
      try {
        record = await HeritageRecord.create(recordPayload);
      } catch (createErr) {
        if (createErr.code === 11000 || String(createErr.message).includes('E11000')) {
          recordPayload.slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
          record = await HeritageRecord.create(recordPayload);
        } else {
          throw createErr;
        }
      }
    } else {
      record = {
        _id: `hr_${Date.now()}`,
        ...recordPayload,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    // Mirror to mockStore and disk cache
    if (record) {
      mockHeritageRecords.unshift(record.toObject ? record.toObject() : record);
      saveMockStore();
    }

    await logAudit({
      req,
      actorId: req.user._id,
      action: isDirectPublish ? 'HERITAGE_PUBLISH' : 'HERITAGE_CREATE_PENDING',
      targetCollection: 'heritageRecords',
      targetId: record._id,
      newValues: { title: record.title.en, slug: record.slug },
    });

    return res.status(201).json({
      success: true,
      message: isDirectPublish ? 'Heritage record published successfully.' : 'Heritage record created and submitted for review.',
      record,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateHeritageRecord = async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const mockIdx = mockHeritageRecords.findIndex(
        (r) => r._id?.toString() === id || r.slug === id
      );
      if (mockIdx === -1) {
        return res.status(404).json({ success: false, message: 'Heritage record not found.' });
      }
      const existing = mockHeritageRecords[mockIdx];
      if (req.user.role !== 'admin' && existing.contributorId?.toString() !== req.user._id?.toString()) {
        return res.status(403).json({ success: false, message: 'You are not authorized to edit this record.' });
      }
      Object.assign(existing, req.body);
      if (req.user.role !== 'admin') {
        delete existing.featured;
        existing.publicationStatus = 'pending_review';
      }
      saveMockStore();
      return res.json({ success: true, message: 'Record updated.', record: existing });
    }

    const record = mongoose.Types.ObjectId.isValid(id)
      ? await HeritageRecord.findById(id)
      : await HeritageRecord.findOne({ slug: id });

    if (!record) {
      return res.status(404).json({ success: false, message: 'Heritage record not found.' });
    }

    // Role check: Admin or creator
    if (req.user.role !== 'admin' && record.contributorId?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You are not authorized to edit this record.' });
    }

    const previousValues = record.toObject();
    Object.assign(record, req.body);

    // Historians cannot directly mark featured or change publication status to published
    if (req.user.role !== 'admin') {
      delete record.featured;
      record.publicationStatus = 'pending_review';
    }

    await record.save();

    const mockIdx = mockHeritageRecords.findIndex(
      (r) => r._id?.toString() === record._id.toString() || r.slug === record.slug
    );
    if (mockIdx !== -1) {
      mockHeritageRecords[mockIdx] = record.toObject ? record.toObject() : record;
      saveMockStore();
    }

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'HERITAGE_UPDATE',
      targetCollection: 'heritageRecords',
      targetId: record._id,
      previousValues: { title: previousValues.title?.en },
      newValues: { title: record.title?.en },
    });

    return res.json({ success: true, message: 'Record updated.', record });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteHeritageRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { permanent = false } = req.query;
    const isPermanent = permanent === 'true' || permanent === true;

    if (mongoose.connection.readyState !== 1) {
      const mockIdx = mockHeritageRecords.findIndex(
        (r) => r._id?.toString() === id || r.slug === id
      );
      if (mockIdx === -1) {
        return res.status(404).json({ success: false, message: 'Heritage record not found.' });
      }
      if (isPermanent) {
        mockHeritageRecords.splice(mockIdx, 1);
        saveMockStore();
        return res.json({ success: true, message: 'Heritage record permanently deleted.' });
      }
      mockHeritageRecords[mockIdx].publicationStatus = 'archived';
      saveMockStore();
      return res.json({ success: true, message: 'Heritage record archived.' });
    }

    const record = mongoose.Types.ObjectId.isValid(id)
      ? await HeritageRecord.findById(id)
      : await HeritageRecord.findOne({ slug: id });

    if (!record) {
      const mockIdx = mockHeritageRecords.findIndex(
        (r) => r._id?.toString() === id || r.slug === id
      );
      if (mockIdx !== -1) {
        if (isPermanent) {
          mockHeritageRecords.splice(mockIdx, 1);
          saveMockStore();
          return res.json({ success: true, message: 'Heritage record permanently deleted.' });
        }
        mockHeritageRecords[mockIdx].publicationStatus = 'archived';
        saveMockStore();
        return res.json({ success: true, message: 'Heritage record archived.' });
      }
      return res.status(404).json({ success: false, message: 'Heritage record not found.' });
    }

    // BR-11: Important published records can be archived or permanently deleted by admin.
    if (isPermanent) {
      await HeritageRecord.findByIdAndDelete(record._id);
      await Bookmark.deleteMany({ heritageRecordId: record._id });

      const mockIdx = mockHeritageRecords.findIndex(
        (r) => r._id?.toString() === record._id.toString() || r.slug === record.slug
      );
      if (mockIdx !== -1) {
        mockHeritageRecords.splice(mockIdx, 1);
        saveMockStore();
      }

      await logAudit({
        req,
        actorId: req.user._id,
        action: 'HERITAGE_PERMANENT_DELETE',
        targetCollection: 'heritageRecords',
        targetId: record._id,
        previousValues: { title: record.title?.en, slug: record.slug },
      });
      return res.json({ success: true, message: 'Heritage record permanently deleted.' });
    } else {
      record.publicationStatus = 'archived';
      await record.save();

      const mockIdx = mockHeritageRecords.findIndex(
        (r) => r._id?.toString() === record._id.toString() || r.slug === record.slug
      );
      if (mockIdx !== -1) {
        mockHeritageRecords[mockIdx] = record.toObject ? record.toObject() : record;
        saveMockStore();
      }

      await logAudit({
        req,
        actorId: req.user._id,
        action: 'HERITAGE_ARCHIVE',
        targetCollection: 'heritageRecords',
        targetId: record._id,
      });
      return res.json({ success: true, message: 'Heritage record archived.' });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

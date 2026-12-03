import mongoose from 'mongoose';
import { Region } from '../models/Region.js';
import { Category } from '../models/Category.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockRegions, mockCategories } from '../utils/mockStore.js';

export const getRegions = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, regions: mockRegions });
    }
    const regions = await Region.find({ isActive: true }).sort({ 'name.en': 1 });
    return res.json({ success: true, regions });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const createRegion = async (req, res) => {
  try {
    const { name, regionCode, description, geographicInformation } = req.body;
    if (!name?.en || !regionCode) {
      return res.status(400).json({ success: false, message: 'English name and region code are required.' });
    }

    const region = await Region.create({
      name,
      regionCode: regionCode.toUpperCase().trim(),
      description,
      geographicInformation,
    });

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'REGION_CREATE',
      targetCollection: 'regions',
      targetId: region._id,
      newValues: { regionCode: region.regionCode },
    });

    return res.status(201).json({ success: true, region });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getCategories = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, categories: mockCategories });
    }
    const categories = await Category.find({ isActive: true }).sort({ 'name.en': 1 });
    return res.json({ success: true, categories });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, slug, description, icon } = req.body;
    if (!name?.en || !slug) {
      return res.status(400).json({ success: false, message: 'English name and category slug are required.' });
    }

    const category = await Category.create({
      name,
      slug: slug.toLowerCase().trim(),
      description,
      icon: icon || 'landmark',
    });

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'CATEGORY_CREATE',
      targetCollection: 'categories',
      targetId: category._id,
      newValues: { slug: category.slug },
    });

    return res.status(201).json({ success: true, category });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

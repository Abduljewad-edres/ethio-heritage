import mongoose from 'mongoose';
import { SiteSetting } from '../models/SiteSetting.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockAboutContent, saveMockStore } from '../utils/mockStore.js';

// Public: Get About Us page content
export const getAboutContent = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, about: mockAboutContent });
    }

    const setting = await SiteSetting.findOne({ key: 'about_page' });
    if (!setting) {
      return res.json({ success: true, about: mockAboutContent });
    }

    return res.json({ success: true, about: setting.value });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Update About Us page content
export const updateAboutContent = async (req, res) => {
  try {
    const { tagline, vision, sections, pillars } = req.body;

    const updated = {
      tagline: tagline || mockAboutContent.tagline,
      vision: vision || mockAboutContent.vision,
      sections: Array.isArray(sections) ? sections : mockAboutContent.sections,
      pillars: Array.isArray(pillars) ? pillars : mockAboutContent.pillars,
    };

    if (mongoose.connection.readyState !== 1) {
      Object.assign(mockAboutContent, updated);
      saveMockStore();
      return res.json({
        success: true,
        message: 'About Us page content updated successfully.',
        about: mockAboutContent,
      });
    }

    const setting = await SiteSetting.findOneAndUpdate(
      { key: 'about_page' },
      { value: updated, updatedBy: mongoose.Types.ObjectId.isValid(req.user?._id) ? req.user._id : null },
      { upsert: true, new: true }
    );

    Object.assign(mockAboutContent, updated);
    saveMockStore();

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'SITE_ABOUT_UPDATE',
      targetCollection: 'siteSettings',
      targetId: setting._id,
    });

    return res.json({
      success: true,
      message: 'About Us page content updated successfully.',
      about: setting.value,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


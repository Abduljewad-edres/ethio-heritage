import { Media } from '../models/Media.js';
import { logAudit } from '../utils/auditLogger.js';

export const uploadMedia = async (req, res) => {
  try {
    let mediaUrl = '';
    let mediaType = req.body.mediaType || 'image';

    if (req.file) {
      mediaUrl = `/uploads/${req.file.filename}`;
      if (req.file.mimetype.startsWith('image/')) mediaType = 'image';
      else if (req.file.mimetype.startsWith('audio/')) mediaType = 'audio';
      else if (req.file.mimetype.startsWith('video/')) mediaType = 'video';
      else mediaType = 'document';
    } else if (req.body.mediaUrl) {
      mediaUrl = req.body.mediaUrl;
    } else {
      return res.status(400).json({ success: false, message: 'No file uploaded or mediaUrl provided.' });
    }

    const {
      title,
      caption,
      altText,
      copyrightOwner = 'Public Cultural Heritage Archive',
      licenseType = 'CC-BY-SA',
    } = req.body;

    const media = await Media.create({
      storageProvider: req.file ? 'local' : 'external',
      storageKey: req.file ? req.file.filename : '',
      mediaUrl,
      mediaType,
      title: title || req.file?.originalname || 'Media Asset',
      caption: typeof caption === 'string' ? { en: caption, om: '', am: '' } : caption || { en: '', om: '', am: '' },
      altText: typeof altText === 'string' ? { en: altText, om: '', am: '' } : altText || { en: '', om: '', am: '' },
      uploadedBy: req.user?._id || null,
      copyrightOwner,
      licenseType,
      consentStatus: true,
      moderationStatus: 'approved',
    });

    await logAudit({
      req,
      actorId: req.user?._id,
      action: 'MEDIA_UPLOAD',
      targetCollection: 'media',
      targetId: media._id,
      newValues: { mediaUrl: media.mediaUrl, mediaType: media.mediaType },
    });

    return res.status(201).json({ success: true, message: 'Media stored successfully.', media });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getMediaById = async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) {
      return res.status(404).json({ success: false, message: 'Media not found.' });
    }
    return res.json({ success: true, media });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) {
      return res.status(404).json({ success: false, message: 'Media not found.' });
    }

    if (req.user.role !== 'admin' && media.uploadedBy?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this media item.' });
    }

    await Media.findByIdAndDelete(req.params.id);
    return res.json({ success: true, message: 'Media item deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


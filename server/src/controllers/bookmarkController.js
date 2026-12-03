import { Bookmark } from '../models/Bookmark.js';

export const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ userId: req.user._id })
      .populate({
        path: 'heritageRecordId',
        populate: [
          { path: 'categoryId', select: 'name slug icon' },
          { path: 'regionId', select: 'name regionCode' },
        ],
      })
      .sort({ createdAt: -1 });

    const records = bookmarks
      .map((b) => b.heritageRecordId)
      .filter((rec) => rec !== null && rec.publicationStatus === 'published');

    return res.json({ success: true, bookmarks: records, count: records.length });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const addBookmark = async (req, res) => {
  try {
    const { heritageRecordId } = req.body;
    if (!heritageRecordId) {
      return res.status(400).json({ success: false, message: 'heritageRecordId is required.' });
    }

    const existing = await Bookmark.findOne({ userId: req.user._id, heritageRecordId });
    if (existing) {
      return res.json({ success: true, message: 'Item already in bookmarks.', bookmark: existing });
    }

    const bookmark = await Bookmark.create({
      userId: req.user._id,
      heritageRecordId,
    });

    return res.status(201).json({ success: true, message: 'Added to your personal collection.', bookmark });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const removeBookmark = async (req, res) => {
  try {
    const { heritageRecordId } = req.params;
    await Bookmark.findOneAndDelete({ userId: req.user._id, heritageRecordId });
    return res.json({ success: true, message: 'Removed from bookmarks.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


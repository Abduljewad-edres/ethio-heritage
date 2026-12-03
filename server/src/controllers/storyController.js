import mongoose from 'mongoose';
import { Story } from '../models/Story.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockStories, saveMockStore } from '../utils/mockStore.js';

export const getStories = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      let stories = [...mockStories];
      if (req.query.language) {
        stories = stories.filter((s) => s.language === req.query.language);
      }
      return res.json({ success: true, stories });
    }
    const { language, search, includeRestricted } = req.query;
    const query = {};
    if (includeRestricted !== 'true' || !req.user || req.user.role !== 'admin') {
      query.accessLevel = 'public';
    }

    if (language) {
      query.language = language;
    }

    if (search) {
      const sRegex = new RegExp(search, 'i');
      query.$or = [
        { 'title.en': sRegex },
        { 'title.om': sRegex },
        { 'title.am': sRegex },
        { narratorName: sRegex },
        { collectionLocation: sRegex },
      ];
    }

    const stories = await Story.find(query)
      .populate('heritageRecordId', 'title slug thumbnailUrl')
      .populate('contributorId', 'fullName email')
      .sort({ createdAt: -1 });

    return res.json({ success: true, stories });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getStoryById = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const story = mockStories.find((s) => s._id === req.params.id);
      if (!story) return res.status(404).json({ success: false, message: 'Story not found.' });
      return res.json({ success: true, story });
    }
    const story = await Story.findById(req.params.id)
      .populate('heritageRecordId', 'title slug thumbnailUrl location')
      .populate('contributorId', 'fullName email');

    if (!story) {
      return res.status(404).json({ success: false, message: 'Story not found.' });
    }

    return res.json({ success: true, story });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const createStory = async (req, res) => {
  try {
    const {
      heritageRecordId,
      title,
      narratorName,
      narratorConsent,
      storyText,
      language = 'en',
      audioUrl,
      videoUrl,
      collectionLocation,
      collectionDate,
      sourceInformation,
      accessLevel = 'public',
    } = req.body;

    if (!title?.en || !narratorName || !storyText?.en) {
      return res.status(400).json({
        success: false,
        message: 'Title (English), narrator name, and story text are required.',
      });
    }

    // BR-08: Sensitive oral histories require narrator consent
    if (narratorConsent !== true && narratorConsent !== 'true') {
      return res.status(400).json({
        success: false,
        message: 'Business Rule BR-08: Narrator consent is strictly required to publish oral histories.',
      });
    }

    if (mongoose.connection.readyState !== 1) {
      const mockStory = {
        _id: `story_${Date.now()}`,
        heritageRecordId: heritageRecordId || null,
        title,
        narratorName,
        narratorConsent: true,
        storyText,
        language: language || 'en',
        audioUrl: audioUrl || '',
        videoUrl: videoUrl || '',
        collectionLocation: collectionLocation || '',
        collectionDate: collectionDate || new Date(),
        sourceInformation: sourceInformation || '',
        accessLevel,
        contributorId: req.user,
        createdAt: new Date(),
      };
      mockStories.unshift(mockStory);
      saveMockStore();
      return res.status(201).json({ success: true, message: 'Oral history recorded successfully.', story: mockStory });
    }

    const story = await Story.create({
      heritageRecordId: heritageRecordId || null,
      title,
      narratorName,
      narratorConsent: true,
      storyText,
      language,
      audioUrl: audioUrl || '',
      videoUrl: videoUrl || '',
      collectionLocation: collectionLocation || '',
      collectionDate: collectionDate || new Date(),
      sourceInformation: sourceInformation || '',
      accessLevel,
      contributorId: mongoose.Types.ObjectId.isValid(req.user?._id) ? req.user._id : null,
    });

    mockStories.unshift(story.toObject ? story.toObject() : story);
    saveMockStore();

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'STORY_CREATE',
      targetCollection: 'stories',
      targetId: story._id,
      newValues: { title: story.title.en, narrator: story.narratorName },
    });

    return res.status(201).json({ success: true, message: 'Oral history recorded successfully.', story });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateStory = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      narratorName,
      narratorConsent,
      storyText,
      language,
      audioUrl,
      videoUrl,
      collectionLocation,
      collectionDate,
      sourceInformation,
      accessLevel,
      heritageRecordId,
    } = req.body;

    if (mongoose.connection.readyState !== 1) {
      const story = mockStories.find((s) => s._id === id);
      if (!story) return res.status(404).json({ success: false, message: 'Story not found.' });

      if (title) story.title = typeof title === 'object' ? title : { en: title, om: '', am: '' };
      if (narratorName) story.narratorName = narratorName;
      if (storyText) story.storyText = typeof storyText === 'object' ? storyText : { en: storyText, om: '', am: '' };
      if (language) story.language = language;
      if (audioUrl !== undefined) story.audioUrl = audioUrl;
      if (videoUrl !== undefined) story.videoUrl = videoUrl;
      if (collectionLocation !== undefined) story.collectionLocation = collectionLocation;
      if (collectionDate) story.collectionDate = new Date(collectionDate);
      if (sourceInformation !== undefined) story.sourceInformation = sourceInformation;
      if (accessLevel) story.accessLevel = accessLevel;
      if (heritageRecordId !== undefined) story.heritageRecordId = heritageRecordId;

      saveMockStore();
      return res.json({ success: true, message: 'Story updated successfully.', story });
    }

    const story = await Story.findById(id);
    if (!story) {
      return res.status(404).json({ success: false, message: 'Story not found.' });
    }

    // Role check: Admin or story author
    if (req.user.role !== 'admin' && String(story.contributorId) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Unauthorized to modify this story record.' });
    }

    if (title) story.title = typeof title === 'object' ? title : { en: title, om: '', am: '' };
    if (narratorName) story.narratorName = narratorName;
    if (narratorConsent !== undefined) story.narratorConsent = !!narratorConsent;
    if (storyText) story.storyText = typeof storyText === 'object' ? storyText : { en: storyText, om: '', am: '' };
    if (language) story.language = language;
    if (audioUrl !== undefined) story.audioUrl = audioUrl;
    if (videoUrl !== undefined) story.videoUrl = videoUrl;
    if (collectionLocation !== undefined) story.collectionLocation = collectionLocation;
    if (collectionDate) story.collectionDate = new Date(collectionDate);
    if (sourceInformation !== undefined) story.sourceInformation = sourceInformation;
    if (accessLevel) story.accessLevel = accessLevel;
    if (heritageRecordId !== undefined) story.heritageRecordId = heritageRecordId || null;

    await story.save();

    const mIdx = mockStories.findIndex((s) => s._id?.toString() === id);
    if (mIdx !== -1) {
      mockStories[mIdx] = story.toObject ? story.toObject() : story;
      saveMockStore();
    }

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'STORY_UPDATE',
      targetCollection: 'stories',
      targetId: story._id,
      newValues: { title: story.title.en, narrator: story.narratorName },
    });

    return res.json({ success: true, message: 'Oral history updated successfully.', story });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteStory = async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const idx = mockStories.findIndex((s) => s._id === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Story not found.' });
      mockStories.splice(idx, 1);
      saveMockStore();
      return res.json({ success: true, message: 'Story deleted successfully.' });
    }

    const story = await Story.findById(id);
    if (!story) {
      return res.status(404).json({ success: false, message: 'Story not found.' });
    }

    if (req.user.role !== 'admin' && String(story.contributorId) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Unauthorized to delete this story record.' });
    }

    await Story.findByIdAndDelete(id);

    const mIdx = mockStories.findIndex((s) => s._id?.toString() === id);
    if (mIdx !== -1) {
      mockStories.splice(mIdx, 1);
      saveMockStore();
    }

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'STORY_DELETE',
      targetCollection: 'stories',
      targetId: id,
    });

    return res.json({ success: true, message: 'Oral history deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

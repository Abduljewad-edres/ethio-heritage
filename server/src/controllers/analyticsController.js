import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { HeritageRecord } from '../models/HeritageRecord.js';
import { Contribution } from '../models/Contribution.js';
import { Report } from '../models/Report.js';
import { Institution } from '../models/Institution.js';
import { Category } from '../models/Category.js';
import { Region } from '../models/Region.js';
import { AuditLog } from '../models/AuditLog.js';
import { mockHeritageRecords, mockUsers } from '../utils/mockStore.js';

export const getOverview = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({
        success: true,
        stats: {
          totalUsers: mockUsers.length,
          totalHistorians: 1,
          totalInstitutions: 1,
          publishedRecords: mockHeritageRecords.length,
          pendingSubmissions: 0,
          pendingReports: 0,
        },
        recentLogs: [
          {
            _id: 'log1',
            action: 'HERITAGE_PUBLISH',
            targetCollection: 'heritageRecords',
            createdAt: new Date(),
            actorId: { fullName: 'Abebe Bikila', email: 'admin@heritage360.et', role: 'admin' },
          },
        ],
      });
    }

    const [
      totalUsers,
      totalHistorians,
      totalInstitutions,
      publishedRecords,
      pendingSubmissions,
      pendingReports,
      recentLogs,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'historian', accountStatus: 'active' }),
      Institution.countDocuments({ verificationStatus: 'verified' }),
      HeritageRecord.countDocuments({ publicationStatus: 'published' }),
      Contribution.countDocuments({ submissionStatus: 'pending' }),
      Report.countDocuments({ reportStatus: 'pending' }),
      AuditLog.find().populate('actorId', 'fullName email role').sort({ createdAt: -1 }).limit(10),
    ]);

    return res.json({
      success: true,
      stats: {
        totalUsers,
        totalHistorians,
        totalInstitutions,
        publishedRecords,
        pendingSubmissions,
        pendingReports,
      },
      recentLogs,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getContentAnalytics = async (req, res) => {
  try {
    const [byCategory, byRecordType, byStatus] = await Promise.all([
      HeritageRecord.aggregate([
        { $group: { _id: '$categoryId', count: { $sum: 1 } } },
        {
          $lookup: {
            from: 'categories',
            localField: '_id',
            foreignField: '_id',
            as: 'category',
          },
        },
        { $unwind: '$category' },
        { $project: { name: '$category.name.en', count: 1 } },
      ]),
      HeritageRecord.aggregate([
        { $group: { _id: '$recordType', count: { $sum: 1 } } },
        { $project: { recordType: '$_id', count: 1, _id: 0 } },
      ]),
      HeritageRecord.aggregate([
        { $group: { _id: '$publicationStatus', count: { $sum: 1 } } },
        { $project: { status: '$_id', count: 1, _id: 0 } },
      ]),
    ]);

    return res.json({
      success: true,
      byCategory,
      byRecordType,
      byStatus,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getRegionAnalytics = async (req, res) => {
  try {
    const byRegion = await HeritageRecord.aggregate([
      { $group: { _id: '$regionId', count: { $sum: 1 } } },
      {
        $lookup: {
          from: 'regions',
          localField: '_id',
          foreignField: '_id',
          as: 'region',
        },
      },
      { $unwind: '$region' },
      { $project: { name: '$region.name.en', code: '$region.regionCode', count: 1 } },
      { $sort: { count: -1 } },
    ]);

    return res.json({ success: true, byRegion });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getAuditLogs = async (req, res) => {
  try {
    const { page = 1, limit = 30 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const logs = await AuditLog.find()
      .populate('actorId', 'fullName email role')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await AuditLog.countDocuments();

    return res.json({
      success: true,
      logs,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

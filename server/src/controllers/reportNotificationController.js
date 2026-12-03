import { Report } from '../models/Report.js';
import { Notification } from '../models/Notification.js';
import { logAudit } from '../utils/auditLogger.js';

export const createReport = async (req, res) => {
  try {
    const { heritageRecordId, reportType = 'incorrect_info', description } = req.body;

    if (!heritageRecordId || !description) {
      return res.status(400).json({ success: false, message: 'heritageRecordId and description are required.' });
    }

    const report = await Report.create({
      reporterId: req.user._id,
      heritageRecordId,
      reportType,
      description,
      reportStatus: 'pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for helping preserve cultural accuracy. Your report has been submitted to the moderation team.',
      report,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getAdminReports = async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { reportStatus: status } : {};

    const reports = await Report.find(query)
      .populate('reporterId', 'fullName email')
      .populate('heritageRecordId', 'title slug recordType')
      .populate('assignedAdminId', 'fullName email')
      .sort({ createdAt: -1 });

    return res.json({ success: true, reports });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const resolveReport = async (req, res) => {
  try {
    const { id } = req.params;
    const { reportStatus, resolutionNotes = '' } = req.body;

    if (!['resolved', 'dismissed', 'under_review'].includes(reportStatus)) {
      return res.status(400).json({ success: false, message: 'Invalid reportStatus.' });
    }

    const report = await Report.findById(id);
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found.' });
    }

    report.reportStatus = reportStatus;
    report.resolutionNotes = resolutionNotes;
    report.assignedAdminId = req.user._id;
    if (reportStatus === 'resolved' || reportStatus === 'dismissed') {
      report.resolvedAt = new Date();
    }
    await report.save();

    await Notification.create({
      recipientId: report.reporterId,
      title: 'Heritage Report Update',
      message: `Your report regarding heritage record has been marked as ${reportStatus}. Notes: ${resolutionNotes || 'Processed by admin.'}`,
      notificationType: 'report_update',
      relatedRecordId: report.heritageRecordId,
    });

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'REPORT_RESOLVE',
      targetCollection: 'reports',
      targetId: report._id,
      newValues: { reportStatus, resolutionNotes },
    });

    return res.json({ success: true, message: `Report status updated to ${reportStatus}.`, report });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ recipientId: req.user._id }).sort({ createdAt: -1 }).limit(50);
    const unreadCount = await Notification.countDocuments({ recipientId: req.user._id, isRead: false });

    return res.json({ success: true, notifications, unreadCount });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const markNotificationRead = async (req, res) => {
  try {
    const { id } = req.params;
    await Notification.findOneAndUpdate({ _id: id, recipientId: req.user._id }, { isRead: true });
    return res.json({ success: true, message: 'Notification marked as read.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const markAllNotificationsRead = async (req, res) => {
  try {
    await Notification.updateMany({ recipientId: req.user._id, isRead: false }, { isRead: true });
    return res.json({ success: true, message: 'All notifications marked as read.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


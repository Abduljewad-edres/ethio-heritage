import mongoose from 'mongoose';
import { HistorianApplication } from '../models/HistorianApplication.js';
import { User } from '../models/User.js';
import { Notification } from '../models/Notification.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockHistorianApplications, mockUsers, saveMockStore } from '../utils/mockStore.js';

export const applyForHistorian = async (req, res) => {
  try {
    const { professionalBiography, qualifications, areasOfExpertise, supportingDocuments = [] } = req.body;

    if (!professionalBiography || !qualifications) {
      return res.status(400).json({ success: false, message: 'Please provide your biography and qualifications.' });
    }

    if (mongoose.connection.readyState !== 1) {
      const newApp = {
        _id: `happ_${Date.now()}`,
        userId: req.user,
        professionalBiography,
        qualifications,
        academicSpecialization: Array.isArray(areasOfExpertise) && areasOfExpertise.length > 0 ? areasOfExpertise[0] : 'Ethiopian Cultural Studies',
        affiliationInstitution: qualifications,
        yearsOfExperience: 3,
        motivationStatement: professionalBiography,
        areasOfExpertise: Array.isArray(areasOfExpertise) ? areasOfExpertise : [areasOfExpertise],
        supportingDocuments,
        applicationStatus: 'pending',
        submittedAt: new Date(),
        createdAt: new Date(),
      };
      mockHistorianApplications.unshift(newApp);
      saveMockStore();
      return res.status(201).json({
        success: true,
        message: 'Historian verification application submitted successfully.',
        application: newApp,
      });
    }

    const existingApplication = await HistorianApplication.findOne({
      userId: req.user._id,
      applicationStatus: 'pending',
    });

    if (existingApplication) {
      return res.status(400).json({ success: false, message: 'You already have a pending historian application under review.' });
    }

    const application = await HistorianApplication.create({
      userId: req.user._id,
      professionalBiography,
      qualifications,
      academicSpecialization: Array.isArray(areasOfExpertise) && areasOfExpertise.length > 0 ? areasOfExpertise[0] : 'Ethiopian Cultural Studies',
      affiliationInstitution: qualifications,
      yearsOfExperience: 3,
      motivationStatement: professionalBiography,
      areasOfExpertise: Array.isArray(areasOfExpertise) ? areasOfExpertise : [areasOfExpertise],
      supportingDocuments,
      applicationStatus: 'pending',
    });

    try {
      await Notification.create({
        recipientId: req.user._id,
        title: 'Historian Application Received',
        message: 'Your application to become a verified historian has been submitted to the administration for review.',
        notificationType: 'submission_received',
      });
    } catch (_) {}

    return res.status(201).json({
      success: true,
      message: 'Historian verification application submitted successfully.',
      application,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getHistorianApplications = async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { applicationStatus: status } : {};

    if (mongoose.connection.readyState === 1) {
      // Auto-sync: ensure all registered users with role 'historian' have an application record
      try {
        const historianUsers = await User.find({ role: 'historian' }).select('_id fullName email role accountStatus preferredLanguage registrationDetails supportingDocuments bio createdAt');
        for (const hUser of historianUsers) {
          const exists = await HistorianApplication.findOne({ userId: hUser._id });
          if (!exists) {
            const det = hUser.registrationDetails || {};
            const fullLocation = [det.address, det.city, det.region, det.country].filter(Boolean).join(', ');
            await HistorianApplication.create({
              userId: hUser._id,
              phone: det.phone || '',
              location: fullLocation,
              highestDegree: det.highestDegree || '',
              universityName: det.universityName || '',
              graduationYear: det.graduationYear || '',
              academicSpecialization: det.academicSpecialization || 'Ethiopian Cultural & Historical Studies',
              affiliationInstitution: det.affiliationInstitution || 'Academic / Independent Researcher',
              yearsOfExperience: det.yearsOfExperience || 1,
              publicationsOrLinks: det.publicationsOrLinks || '',
              motivationStatement:
                det.motivationStatement ||
                hUser.bio ||
                `Application for verification submitted during account registration by ${hUser.fullName} (${hUser.email}).`,
              professionalBiography: det.motivationStatement || hUser.bio || `Registered historian applicant: ${hUser.fullName}`,
              qualifications:
                [det.highestDegree, det.universityName, det.affiliationInstitution].filter(Boolean).join(' — ') ||
                'Academic Credentials Submitted upon Registration',
              areasOfExpertise: det.academicSpecialization ? [det.academicSpecialization] : ['Ethiopian History & Heritage'],
              supportingDocuments: Array.isArray(hUser.supportingDocuments) ? hUser.supportingDocuments : [],
              applicationStatus:
                hUser.accountStatus === 'active'
                  ? 'approved'
                  : hUser.accountStatus === 'rejected'
                  ? 'rejected'
                  : 'pending',
              submittedAt: hUser.createdAt || new Date(),
            });
          }
        }
      } catch (syncErr) {
        console.warn('[Historian Sync Warning]:', syncErr.message);
      }

      const applications = await HistorianApplication.find(query)
        .populate('userId', 'fullName email role accountStatus profileImage preferredLanguage registrationDetails supportingDocuments')
        .populate('reviewedBy', 'fullName email')
        .sort({ createdAt: -1 });

      return res.json({ success: true, applications });
    }

    // Fallback: mock store auto-sync and query
    for (const mUser of mockUsers) {
      if (mUser.role === 'historian') {
        const hasApp = mockHistorianApplications.some((a) => (a.userId?._id || a.userId) === mUser._id);
        if (!hasApp) {
          mockHistorianApplications.push({
            _id: `happ_${mUser._id}`,
            userId: {
              _id: mUser._id,
              fullName: mUser.fullName,
              email: mUser.email,
              role: mUser.role,
              accountStatus: mUser.accountStatus,
            },
            academicSpecialization: 'Ethiopian Cultural & Historical Studies',
            affiliationInstitution: 'Academic / Independent Scholar',
            yearsOfExperience: 3,
            motivationStatement: `Registration credentials submitted by ${mUser.fullName}.`,
            professionalBiography: mUser.bio || `Registered historian: ${mUser.fullName}`,
            qualifications: 'Academic Credentials Submitted upon Registration',
            areasOfExpertise: ['Ethiopian History'],
            applicationStatus: mUser.accountStatus === 'active' ? 'approved' : 'pending',
            submittedAt: new Date(),
            createdAt: new Date(),
          });
        }
      }
    }

    let results = mockHistorianApplications;
    if (status) {
      results = results.filter((a) => a.applicationStatus === status);
    }
    return res.json({ success: true, applications: results });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const reviewHistorianApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const { decision, reviewNotes = '' } = req.body;

    if (!['approved', 'rejected'].includes(decision)) {
      return res.status(400).json({ success: false, message: 'Decision must be "approved" or "rejected".' });
    }

    if (mongoose.connection.readyState !== 1) {
      const appIndex = mockHistorianApplications.findIndex((a) => a._id === id);
      if (appIndex === -1) {
        return res.status(404).json({ success: false, message: 'Historian application not found.' });
      }
      const app = mockHistorianApplications[appIndex];
      app.applicationStatus = decision;
      app.reviewNotes = reviewNotes;
      app.reviewedAt = new Date();

      const userTarget = mockUsers.find(
        (u) => u._id === (app.userId?._id || app.userId)
      );
      if (userTarget) {
        if (decision === 'approved') {
          userTarget.role = 'historian';
          userTarget.accountStatus = 'active';
        } else {
          userTarget.accountStatus = 'rejected';
        }
      }
      saveMockStore();
      return res.json({
        success: true,
        message: `Historian application marked as ${decision}.`,
        application: app,
      });
    }

    const application = await HistorianApplication.findById(id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Historian application not found.' });
    }

    application.applicationStatus = decision;
    application.reviewedBy = req.user._id;
    application.reviewNotes = reviewNotes;
    application.reviewedAt = new Date();
    await application.save();

    const targetUser = await User.findById(application.userId);
    if (targetUser) {
      if (decision === 'approved') {
        targetUser.role = 'historian';
        targetUser.accountStatus = 'active';
        await targetUser.save();
      } else if (decision === 'rejected') {
        targetUser.accountStatus = 'rejected';
        await targetUser.save();
      }

      try {
        await Notification.create({
          recipientId: targetUser._id,
          title: decision === 'approved' ? 'Historian Verification Approved!' : 'Historian Application Decision',
          message:
            decision === 'approved'
              ? 'Congratulations! Your application as a Verified Historian on Heritage360 has been approved.'
              : `Your application could not be approved at this time. Notes: ${reviewNotes || 'Criteria not met.'}`,
          notificationType: decision === 'approved' ? 'account_verified' : 'content_rejected',
        });
      } catch (_) {}
    }

    try {
      await logAudit({
        req,
        actorId: req.user._id,
        action: 'HISTORIAN_VERIFICATION_REVIEW',
        targetCollection: 'historianApplications',
        targetId: application._id,
        newValues: { decision, reviewNotes, applicantId: application.userId },
      });
    } catch (_) {}

    return res.json({
      success: true,
      message: `Historian application marked as ${decision}.`,
      application,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


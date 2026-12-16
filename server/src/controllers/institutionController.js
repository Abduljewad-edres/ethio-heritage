import { Institution } from '../models/Institution.js';
import { User } from '../models/User.js';
import { Notification } from '../models/Notification.js';
import { logAudit } from '../utils/auditLogger.js';

export const applyInstitution = async (req, res) => {
  try {
    const {
      institutionName,
      institutionType,
      description,
      contactEmail,
      contactPhone,
      address,
      region,
      website,
    } = req.body;

    if (!institutionName || !contactEmail) {
      return res.status(400).json({ success: false, message: 'Institution name and contact email are required.' });
    }

    const institution = await Institution.create({
      institutionName,
      institutionType: institutionType || 'cultural_center',
      description,
      contactEmail,
      contactPhone,
      address,
      region,
      website,
      representativeUserId: req.user._id,
      verificationStatus: 'pending',
    });

    await Notification.create({
      recipientId: req.user._id,
      title: 'Institution Registration Submitted',
      message: `Your institution profile for "${institutionName}" has been submitted for administrative verification.`,
      notificationType: 'submission_received',
    });

    return res.status(201).json({
      success: true,
      message: 'Institution profile registered and pending verification.',
      institution,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getInstitutions = async (req, res) => {
  try {
    const { status = 'verified' } = req.query;
    const query = status === 'all' ? {} : { verificationStatus: status };

    const institutions = await Institution.find(query)
      .populate('representativeUserId', 'fullName email')
      .populate('verifiedBy', 'fullName email')
      .sort({ createdAt: -1 });

    return res.json({ success: true, institutions });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getInstitutionById = async (req, res) => {
  try {
    const institution = await Institution.findById(req.params.id)
      .populate('representativeUserId', 'fullName email')
      .populate('verifiedBy', 'fullName email');

    if (!institution) {
      return res.status(404).json({ success: false, message: 'Institution not found.' });
    }

    return res.json({ success: true, institution });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const updateInstitution = async (req, res) => {
  try {
    const institution = await Institution.findById(req.params.id);
    if (!institution) {
      return res.status(404).json({ success: false, message: 'Institution not found.' });
    }

    // Must be representative user or admin
    if (req.user.role !== 'admin' && institution.representativeUserId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this institution.' });
    }

    Object.assign(institution, req.body);
    // Prevent overriding verificationStatus unless admin
    if (req.user.role !== 'admin') {
      institution.verificationStatus = 'pending';
    }

    await institution.save();
    return res.json({ success: true, message: 'Institution updated.', institution });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const verifyInstitution = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'verified' | 'rejected'

    if (!['verified', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status must be "verified" or "rejected".' });
    }

    const institution = await Institution.findById(id);
    if (!institution) {
      return res.status(404).json({ success: false, message: 'Institution not found.' });
    }

    institution.verificationStatus = status;
    institution.verifiedBy = req.user._id;
    institution.verifiedAt = new Date();
    await institution.save();

    if (status === 'verified') {
      const rep = await User.findById(institution.representativeUserId);
      if (rep) {
        rep.role = 'institution';
        rep.accountStatus = 'active';
        await rep.save();
      }
    } else if (status === 'rejected') {
      const rep = await User.findById(institution.representativeUserId);
      if (rep) {
        rep.accountStatus = 'rejected';
        await rep.save();
      }
    }

    await Notification.create({
      recipientId: institution.representativeUserId,
      title: status === 'verified' ? 'Institution Verified!' : 'Institution Verification Status',
      message: `Your institution "${institution.institutionName}" verification status is now: ${status}.`,
      notificationType: status === 'verified' ? 'account_verified' : 'status_change',
    });

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'INSTITUTION_VERIFY',
      targetCollection: 'institutions',
      targetId: institution._id,
      newValues: { status, institutionName: institution.institutionName },
    });

    return res.json({ success: true, message: `Institution marked as ${status}.`, institution });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


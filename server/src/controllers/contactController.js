import mongoose from 'mongoose';
import { ContactMessage } from '../models/ContactMessage.js';
import { SiteSetting } from '../models/SiteSetting.js';
import { logAudit } from '../utils/auditLogger.js';
import { mockContactMessages, mockContactInfo, saveMockStore } from '../utils/mockStore.js';

// Public: Submit a new contact message
export const submitContactMessage = async (req, res) => {
  try {
    const { fullName, email, subject, message } = req.body;

    if (!fullName || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full name, email, subject, and message.',
      });
    }

    if (mongoose.connection.readyState !== 1) {
      const newMsg = {
        _id: `msg_${Date.now()}`,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        message: message.trim(),
        status: 'unread',
        adminNotes: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockContactMessages.unshift(newMsg);
      saveMockStore();
      return res.status(201).json({
        success: true,
        message: 'Your message has been securely submitted to the Heritage360 admin team.',
        contactMessage: newMsg,
      });
    }

    const contactMessage = await ContactMessage.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      status: 'unread',
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been securely submitted to the Heritage360 admin team.',
      contactMessage,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Get all contact messages
export const getContactMessages = async (req, res) => {
  try {
    const { status, search } = req.query;

    if (mongoose.connection.readyState !== 1) {
      let filtered = [...mockContactMessages];
      if (status && status !== 'all') {
        filtered = filtered.filter((m) => m.status === status);
      }
      if (search) {
        const s = search.toLowerCase();
        filtered = filtered.filter(
          (m) =>
            m.fullName.toLowerCase().includes(s) ||
            m.email.toLowerCase().includes(s) ||
            m.subject.toLowerCase().includes(s) ||
            m.message.toLowerCase().includes(s)
        );
      }
      return res.json({
        success: true,
        count: filtered.length,
        unreadCount: mockContactMessages.filter((m) => m.status === 'unread').length,
        messages: filtered,
      });
    }

    const query = {};
    if (status && status !== 'all') {
      query.status = status;
    }
    if (search) {
      const sRegex = new RegExp(search, 'i');
      query.$or = [{ fullName: sRegex }, { email: sRegex }, { subject: sRegex }, { message: sRegex }];
    }

    const [messages, unreadCount] = await Promise.all([
      ContactMessage.find(query).sort({ createdAt: -1 }),
      ContactMessage.countDocuments({ status: 'unread' }),
    ]);

    return res.json({
      success: true,
      count: messages.length,
      unreadCount,
      messages,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Update status / admin notes
export const updateMessageStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    if (mongoose.connection.readyState !== 1) {
      const msg = mockContactMessages.find((m) => m._id === id);
      if (!msg) return res.status(404).json({ success: false, message: 'Message not found.' });
      if (status) msg.status = status;
      if (adminNotes !== undefined) msg.adminNotes = adminNotes;
      if (status === 'replied') msg.repliedAt = new Date();
      msg.updatedAt = new Date();
      saveMockStore();
      return res.json({ success: true, message: 'Message updated successfully.', contactMessage: msg });
    }

    const msg = await ContactMessage.findById(id);
    if (!msg) {
      return res.status(404).json({ success: false, message: 'Message not found.' });
    }

    if (status) msg.status = status;
    if (adminNotes !== undefined) msg.adminNotes = adminNotes;
    if (status === 'replied' && !msg.repliedAt) msg.repliedAt = new Date();

    await msg.save();

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'CONTACT_MESSAGE_UPDATE',
      targetCollection: 'contactMessages',
      targetId: msg._id,
      newValues: { status: msg.status, adminNotes: msg.adminNotes },
    });

    return res.json({ success: true, message: 'Message status updated.', contactMessage: msg });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Delete contact message
export const deleteContactMessage = async (req, res) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const idx = mockContactMessages.findIndex((m) => m._id === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Message not found.' });
      mockContactMessages.splice(idx, 1);
      saveMockStore();
      return res.json({ success: true, message: 'Message deleted successfully.' });
    }

    const msg = await ContactMessage.findByIdAndDelete(id);
    if (!msg) {
      return res.status(404).json({ success: false, message: 'Message not found.' });
    }

    await logAudit({
      req,
      actorId: req.user._id,
      action: 'CONTACT_MESSAGE_DELETE',
      targetCollection: 'contactMessages',
      targetId: id,
    });

    return res.json({ success: true, message: 'Message deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Public: Get official contact info
export const getContactInfo = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ success: true, contactInfo: mockContactInfo });
    }

    const setting = await SiteSetting.findOne({ key: 'contact_info' });
    if (!setting) {
      return res.json({ success: true, contactInfo: mockContactInfo });
    }

    return res.json({ success: true, contactInfo: setting.value });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Admin: Update official contact info
export const updateContactInfo = async (req, res) => {
  try {
    const { email, supportEmail, phone, emergencyPhone, address, officeHours, telegram, website } = req.body;

    const updated = {
      email: email !== undefined ? email.trim() : (mockContactInfo.email || ''),
      supportEmail: supportEmail !== undefined ? supportEmail.trim() : (mockContactInfo.supportEmail || ''),
      phone: phone !== undefined ? phone.trim() : (mockContactInfo.phone || ''),
      emergencyPhone: emergencyPhone !== undefined ? emergencyPhone.trim() : (mockContactInfo.emergencyPhone || ''),
      telegram: telegram !== undefined ? telegram.trim() : (mockContactInfo.telegram || ''),
      website: website !== undefined ? website.trim() : (mockContactInfo.website || ''),
      address: {
        en: address?.en !== undefined ? address.en.trim() : (mockContactInfo.address?.en || ''),
        om: address?.om !== undefined ? address.om.trim() : (mockContactInfo.address?.om || ''),
        am: address?.am !== undefined ? address.am.trim() : (mockContactInfo.address?.am || ''),
      },
      officeHours: {
        en: officeHours?.en !== undefined ? officeHours.en.trim() : (mockContactInfo.officeHours?.en || ''),
        om: officeHours?.om !== undefined ? officeHours.om.trim() : (mockContactInfo.officeHours?.om || ''),
        am: officeHours?.am !== undefined ? officeHours.am.trim() : (mockContactInfo.officeHours?.am || ''),
      },
    };

    if (mongoose.connection.readyState !== 1) {
      Object.assign(mockContactInfo, updated);
      saveMockStore();
      return res.json({ success: true, message: 'Contact info updated successfully.', contactInfo: mockContactInfo });
    }

    const setting = await SiteSetting.findOneAndUpdate(
      { key: 'contact_info' },
      { value: updated, updatedBy: mongoose.Types.ObjectId.isValid(req.user?._id) ? req.user._id : null },
      { upsert: true, new: true }
    );

    Object.assign(mockContactInfo, updated);
    saveMockStore();

    try {
      await logAudit({
        req,
        actorId: req.user?._id,
        action: 'SITE_CONTACT_UPDATE',
        targetCollection: 'siteSettings',
        targetId: setting._id,
      });
    } catch (auditErr) {
      console.warn('[AuditLog] Notice:', auditErr.message);
    }

    return res.json({ success: true, message: 'Contact info updated successfully.', contactInfo: setting.value });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


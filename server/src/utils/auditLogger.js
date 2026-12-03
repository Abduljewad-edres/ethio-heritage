import mongoose from 'mongoose';
import { AuditLog } from '../models/AuditLog.js';

export const logAudit = async ({ req, actorId, action, targetCollection, targetId, previousValues = null, newValues = null }) => {
  try {
    if (mongoose.connection.readyState !== 1) return;

    const ipAddress = req?.ip || req?.headers?.['x-forwarded-for'] || '127.0.0.1';
    const actor = actorId || req?.user?._id;
    if (!actor || !mongoose.Types.ObjectId.isValid(actor)) return;

    const validTargetId = targetId && mongoose.Types.ObjectId.isValid(targetId) ? targetId : null;

    await AuditLog.create({
      actorId: actor,
      action,
      targetCollection,
      targetId: validTargetId,
      previousValues,
      newValues,
      ipAddress,
    });
  } catch (err) {
    console.warn('[AuditLog] Notice:', err.message);
  }
};


import mongoose from 'mongoose';
import { Contribution } from '../models/Contribution.js';
import { Review } from '../models/Review.js';
import { HeritageRecord } from '../models/HeritageRecord.js';
import { Category } from '../models/Category.js';
import { Region } from '../models/Region.js';
import { User } from '../models/User.js';
import { Notification } from '../models/Notification.js';
import { logAudit } from '../utils/auditLogger.js';
import {
  mockContributions,
  mockHeritageRecords,
  mockCategories,
  mockRegions,
  mockUsers,
  saveMockStore,
} from '../utils/mockStore.js';

export const createContribution = async (req, res) => {
  try {
    const { submissionType = 'new', heritageRecordId, submittedContent, changeSummary } = req.body;

    if (!submittedContent || !submittedContent.title?.en) {
      return res.status(400).json({ success: false, message: 'Submitted content with English title is required.' });
    }

    const isDBConnected = mongoose.connection.readyState === 1;

    // Resolve safe contributor ObjectId
    let validContributorId = null;
    if (isDBConnected) {
      if (req.user?._id && mongoose.Types.ObjectId.isValid(req.user._id)) {
        validContributorId = req.user._id;
      } else if (req.user?.email) {
        const u = await User.findOne({ email: req.user.email });
        if (u) validContributorId = u._id;
      }
    }

    if (!isDBConnected || !validContributorId) {
      const mockContrib = {
        _id: `contrib_${Date.now()}`,
        contributorId: req.user || { fullName: 'Historian Contributor', email: 'historian@heritage360.et' },
        institutionId: null,
        heritageRecordId: heritageRecordId || null,
        submissionType,
        submittedContent,
        changeSummary: changeSummary || 'Initial contribution submission.',
        submissionStatus: 'pending',
        createdAt: new Date(),
      };
      mockContributions.unshift(mockContrib);
      saveMockStore();
      return res.status(201).json({
        success: true,
        message: 'Contribution submitted for review.',
        contribution: mockContrib,
      });
    }

    const contribution = await Contribution.create({
      contributorId: validContributorId,
      institutionId: req.user?.role === 'institution' && mongoose.Types.ObjectId.isValid(req.user?.institutionId) ? req.user.institutionId : null,
      heritageRecordId: heritageRecordId && mongoose.Types.ObjectId.isValid(heritageRecordId) ? heritageRecordId : null,
      submissionType,
      submittedContent,
      changeSummary: changeSummary || 'Initial contribution submission.',
      submissionStatus: 'pending',
    });

    // Mirror to mockContributions and disk store
    mockContributions.unshift(contribution.toObject ? contribution.toObject() : contribution);
    saveMockStore();

    try {
      await Notification.create({
        recipientId: validContributorId,
        title: 'Contribution Received',
        message: `Your contribution "${submittedContent.title.en}" has been received and entered into the review queue.`,
        notificationType: 'submission_received',
        relatedRecordId: contribution._id,
      });
    } catch (notifErr) {
      console.warn('[Notification] Dispatch skipped:', notifErr.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Contribution submitted for review.',
      contribution,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getMyContributions = async (req, res) => {
  try {
    const isDBConnected = mongoose.connection.readyState === 1;

    if (!isDBConnected) {
      const list = mockContributions.filter(
        (c) =>
          c.contributorId?._id === req.user?._id ||
          c.contributorId === req.user?._id ||
          c.contributorId?.email === req.user?.email
      );
      return res.json({ success: true, contributions: list });
    }

    let queryId = req.user?._id;
    if (!mongoose.Types.ObjectId.isValid(queryId)) {
      const u = await User.findOne({ email: req.user?.email });
      if (u) queryId = u._id;
    }

    const contributions = await Contribution.find({ contributorId: queryId })
      .populate('heritageRecordId', 'title slug recordType')
      .sort({ createdAt: -1 });

    if (contributions.length === 0 && mockContributions.length > 0) {
      const list = mockContributions.filter(
        (c) =>
          c.contributorId?._id === req.user?._id ||
          c.contributorId === req.user?._id ||
          c.contributorId?.email === req.user?.email
      );
      return res.json({ success: true, contributions: list });
    }

    return res.json({ success: true, contributions });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getAdminContributions = async (req, res) => {
  try {
    const { status } = req.query;
    const isDBConnected = mongoose.connection.readyState === 1;

    if (!isDBConnected) {
      const list = status
        ? mockContributions.filter((c) => c.submissionStatus === status)
        : mockContributions;
      return res.json({ success: true, contributions: list });
    }

    const query = status ? { submissionStatus: status } : {};

    let contributions = await Contribution.find(query)
      .populate('contributorId', 'fullName email role profileImage')
      .populate('heritageRecordId', 'title slug recordType')
      .sort({ createdAt: -1 });

    // Sync from Atlas to mockContributions
    if (contributions.length > 0) {
      for (const c of contributions) {
        const idx = mockContributions.findIndex((m) => m._id?.toString() === c._id?.toString());
        if (idx === -1) {
          mockContributions.unshift(c.toObject ? c.toObject() : c);
        }
      }
      saveMockStore();
    } else if (mockContributions.length > 0) {
      const list = status
        ? mockContributions.filter((c) => c.submissionStatus === status)
        : mockContributions;
      return res.json({ success: true, contributions: list });
    }

    return res.json({ success: true, contributions });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const reviewContribution = async (req, res) => {
  try {
    const { id } = req.params;
    const { decision, comments, sourceAssessment = 'verified_primary' } = req.body;

    if (!['approved', 'rejected', 'changes_requested'].includes(decision)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid decision. Must be "approved", "rejected", or "changes_requested".',
      });
    }

    if (!comments) {
      return res.status(400).json({ success: false, message: 'Review comments are mandatory.' });
    }

    const isDBConnected = mongoose.connection.readyState === 1;

    // Resolve reviewer identity
    let reviewerObjectId = null;
    if (isDBConnected) {
      if (req.user?._id && mongoose.Types.ObjectId.isValid(req.user._id)) {
        reviewerObjectId = req.user._id;
      } else if (req.user?.email) {
        const dbAdmin = await User.findOne({ email: req.user.email });
        if (dbAdmin) reviewerObjectId = dbAdmin._id;
      }
    } else {
      reviewerObjectId = req.user?._id || 'usr_admin';
    }

    // Retrieve contribution
    let contribution = null;
    let isMock = false;

    if (isDBConnected && mongoose.Types.ObjectId.isValid(id)) {
      contribution = await Contribution.findById(id);
    }

    if (!contribution) {
      const mockC = mockContributions.find((c) => c._id === id || String(c._id) === String(id));
      if (mockC) {
        contribution = mockC;
        isMock = true;
      }
    }

    if (!contribution) {
      return res.status(404).json({ success: false, message: 'Contribution submission not found.' });
    }

    // BR-05: Contributors cannot approve their own submissions (Historians / Institutions)
    // Administrators with overall platform authority can review and publish.
    const contributorIdStr = (contribution.contributorId?._id || contribution.contributorId || '').toString();
    const reviewerIdStr = (req.user?._id || '').toString();
    if (req.user?.role !== 'admin' && contributorIdStr && reviewerIdStr && contributorIdStr === reviewerIdStr) {
      return res.status(403).json({
        success: false,
        message: 'Business Rule BR-05 Violation: Contributors cannot approve their own submissions.',
      });
    }

    let publishedRecord = null;

    // If approved, create or update the heritage record
    if (decision === 'approved') {
      const payload = contribution.submittedContent || {};

      // 1. Resolve Category
      let catDoc = null;
      if (isDBConnected) {
        if (payload.categoryId && mongoose.Types.ObjectId.isValid(payload.categoryId)) {
          catDoc = await Category.findById(payload.categoryId);
        }
        if (!catDoc && payload.categoryId) {
          catDoc = await Category.findOne({ slug: String(payload.categoryId).toLowerCase() });
        }
        if (!catDoc && payload.recordType) {
          const typeToSlug = {
            historical_site: 'historical-places',
            culture_tradition: 'cultures-traditions',
            food_coffee: 'food-coffee',
            music_arts: 'music-arts',
            festival: 'festivals',
            arts_crafts: 'arts-crafts',
            language_literature: 'languages-literature',
            oral_history: 'oral-history',
          };
          const targetSlug = typeToSlug[payload.recordType] || 'historical-places';
          catDoc = await Category.findOne({ slug: targetSlug });
        }
        if (!catDoc) {
          catDoc = await Category.findOne({});
        }
        if (!catDoc) {
          catDoc = await Category.create({
            name: { en: 'Historical Places', om: 'Bakkeewwan Seenaa', am: 'ታሪካዊ ቦታዎች' },
            slug: 'historical-places',
            icon: 'landmark',
            description: { en: 'Historical places and ancient monuments.', om: '', am: '' },
          });
        }
      } else {
        catDoc = mockCategories.find(
          (c) => c._id === payload.categoryId || c.slug === payload.categoryId
        ) || mockCategories[0];
      }
      const safeCategoryId = catDoc ? catDoc._id : 'cat_places';

      // 2. Resolve Region
      let regDoc = null;
      if (isDBConnected) {
        if (payload.regionId && mongoose.Types.ObjectId.isValid(payload.regionId)) {
          regDoc = await Region.findById(payload.regionId);
        }
        if (!regDoc && payload.location?.region) {
          regDoc = await Region.findOne({ 'name.en': new RegExp(payload.location.region, 'i') });
        }
        if (!regDoc) {
          regDoc = await Region.findOne({});
        }
        if (!regDoc) {
          regDoc = await Region.create({
            name: { en: 'National / Pan-Ethiopian', om: 'Itoophiyaa', am: 'ኢትዮጵያ' },
            regionCode: 'ET',
            description: { en: 'Ethiopian cultural heritage locations.', om: '', am: '' },
          });
        }
      } else {
        regDoc = mockRegions.find(
          (r) => r._id === payload.regionId || r.regionCode === payload.regionId
        ) || mockRegions[0];
      }
      const safeRegionId = regDoc ? regDoc._id : 'reg_aa';

      // 3. Resolve Contributor and Institution IDs
      let validContributorId = null;
      const rawContrib = contribution.contributorId?._id || contribution.contributorId;
      if (isDBConnected) {
        if (rawContrib && mongoose.Types.ObjectId.isValid(rawContrib)) {
          validContributorId = rawContrib;
        } else if (reviewerObjectId && mongoose.Types.ObjectId.isValid(reviewerObjectId)) {
          validContributorId = reviewerObjectId;
        } else {
          const anyUser = await User.findOne({});
          if (anyUser) validContributorId = anyUser._id;
        }
      } else {
        validContributorId = rawContrib || 'usr_historian';
      }

      let validInstitutionId = null;
      const rawInst = contribution.institutionId?._id || contribution.institutionId;
      if (isDBConnected && rawInst && mongoose.Types.ObjectId.isValid(rawInst)) {
        validInstitutionId = rawInst;
      }

      // 4. Normalize Multilingual Text
      const normTitle = typeof payload.title === 'object' && payload.title
        ? { en: payload.title.en || '', om: payload.title.om || '', am: payload.title.am || '' }
        : { en: String(payload.title || 'Untitled Heritage Record'), om: '', am: '' };
      if (!normTitle.en && (normTitle.om || normTitle.am)) {
        normTitle.en = normTitle.om || normTitle.am;
      }
      if (!normTitle.en) normTitle.en = 'Untitled Ethiopian Heritage';

      const normMulti = (val) => {
        if (typeof val === 'object' && val !== null) {
          return { en: val.en || '', om: val.om || '', am: val.am || '' };
        }
        return { en: String(val || ''), om: '', am: '' };
      };

      const validRecordTypes = [
        'historical_site',
        'culture_tradition',
        'food_coffee',
        'music_arts',
        'festival',
        'arts_crafts',
        'language_literature',
        'oral_history',
      ];
      const cleanRecordType = validRecordTypes.includes(payload.recordType)
        ? payload.recordType
        : 'historical_site';

      const cleanLocation = {
        region: payload.location?.region || '',
        zone: payload.location?.zone || '',
        woreda: payload.location?.woreda || '',
        city: payload.location?.city || '',
        specificLocality: payload.location?.specificLocality || '',
        latitude: Number(payload.location?.latitude) || 9.03,
        longitude: Number(payload.location?.longitude) || 38.74,
        elevation: payload.location?.elevation ? String(payload.location.elevation) : '',
      };

      const cleanGalleryPhotos = Array.isArray(payload.galleryPhotos)
        ? payload.galleryPhotos
            .filter((p) => p && p.url && String(p.url).trim() !== '')
            .map((p) => ({
              url: String(p.url).trim(),
              caption: p.caption || '',
              photographer: p.photographer || '',
            }))
        : [];

      const cleanReferences = Array.isArray(payload.references)
        ? payload.references
            .filter((r) => r && (r.title || r.name))
            .map((r) => ({
              title: r.title || r.name || 'Historical Source',
              author: r.author || '',
              year: r.year ? String(r.year) : '',
              url: r.url || '',
            }))
        : [];

      const cleanVisitingInfo = {
        bestTime: payload.visitingInfo?.bestTime || '',
        openHours: payload.visitingInfo?.openHours || '',
        entranceFee: payload.visitingInfo?.entranceFee || '',
        guideAvailable: payload.visitingInfo?.guideAvailable !== false,
        tips: payload.visitingInfo?.tips || '',
      };

      const cleanThreat = ['Low', 'Moderate', 'High', 'Critical'].includes(payload.conservationStatus?.threatLevel)
        ? payload.conservationStatus.threatLevel
        : 'Low';

      const cleanConservation = {
        status: payload.conservationStatus?.status || 'Good',
        threatLevel: cleanThreat,
        conservationNotes: payload.conservationStatus?.conservationNotes || '',
      };

      // 5. Resolve target heritage record and generate collision-proof slug
      let targetRecordId = null;
      if (contribution.heritageRecordId) {
        const rawHrId = contribution.heritageRecordId?._id || contribution.heritageRecordId;
        if (isDBConnected && mongoose.Types.ObjectId.isValid(rawHrId)) {
          targetRecordId = rawHrId;
        } else if (!isDBConnected && rawHrId) {
          targetRecordId = rawHrId;
        }
      }

      const baseSlug = (payload.slug || normTitle.en || `heritage-${Date.now()}`)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || `heritage-${Date.now()}`;

      let uniqueSlug = baseSlug;

      if (isDBConnected) {
        // If not explicitly linked by ID, check if a record with matching title was previously created
        if (!targetRecordId && normTitle.en) {
          const escapedTitle = normTitle.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const existingByTitle = await HeritageRecord.findOne({
            'title.en': new RegExp(`^${escapedTitle}$`, 'i'),
          });
          if (existingByTitle) {
            targetRecordId = existingByTitle._id;
            contribution.heritageRecordId = existingByTitle._id;
            uniqueSlug = existingByTitle.slug;
          }
        }

        // Loop until guaranteed unique across heritagerecords
        let counter = 1;
        while (true) {
          const query = targetRecordId
            ? { slug: uniqueSlug, _id: { $ne: targetRecordId } }
            : { slug: uniqueSlug };
          const conflict = await HeritageRecord.findOne(query);
          if (!conflict) break;
          uniqueSlug = `${baseSlug}-${counter}`;
          counter++;
        }
      } else {
        if (!targetRecordId && normTitle.en) {
          const existingMock = mockHeritageRecords.find(
            (m) => m.title?.en?.toLowerCase() === normTitle.en.toLowerCase()
          );
          if (existingMock) {
            targetRecordId = existingMock._id;
            contribution.heritageRecordId = existingMock._id;
            uniqueSlug = existingMock.slug;
          }
        }

        let counter = 1;
        while (true) {
          const conflict = mockHeritageRecords.some(
            (m) => m.slug === uniqueSlug && (!targetRecordId || String(m._id) !== String(targetRecordId))
          );
          if (!conflict) break;
          uniqueSlug = `${baseSlug}-${counter}`;
          counter++;
        }
      }

      const recordPayload = {
        title: normTitle,
        slug: uniqueSlug,
        recordType: cleanRecordType,
        categoryId: safeCategoryId,
        regionId: safeRegionId,
        summary: normMulti(payload.summary),
        descriptions: normMulti(payload.descriptions),
        historicalBackground: normMulti(payload.historicalBackground),
        architecturalDetails: normMulti(payload.architecturalDetails),
        culturalSignificance: normMulti(payload.culturalSignificance),
        location: cleanLocation,
        associatedCommunities: Array.isArray(payload.associatedCommunities) ? payload.associatedCommunities : [],
        mediaIds: [],
        thumbnailUrl: payload.thumbnailUrl || (cleanGalleryPhotos[0]?.url || ''),
        galleryPhotos: cleanGalleryPhotos,
        panoramaUrl: payload.panoramaUrl || '',
        audioUrl: payload.audioUrl || '',
        videoUrl: payload.videoUrl || '',
        references: cleanReferences,
        visitingInfo: cleanVisitingInfo,
        conservationStatus: cleanConservation,
        contributorId: validContributorId,
        institutionId: validInstitutionId,
        verificationStatus: 'verified',
        publicationStatus: 'published',
        visibility: 'public',
        featured: true,
        publishedAt: new Date(),
      };

      if (isDBConnected && !isMock) {
        if (targetRecordId) {
          publishedRecord = await HeritageRecord.findByIdAndUpdate(
            targetRecordId,
            { ...recordPayload, updatedAt: new Date() },
            { new: true }
          );
          if (!publishedRecord) {
            publishedRecord = await HeritageRecord.create(recordPayload);
          }
          contribution.heritageRecordId = publishedRecord._id;
        } else {
          try {
            publishedRecord = await HeritageRecord.create(recordPayload);
            contribution.heritageRecordId = publishedRecord._id;
          } catch (createErr) {
            if (createErr.code === 11000 || String(createErr.message).includes('E11000')) {
              const fallbackSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
              recordPayload.slug = fallbackSlug;
              publishedRecord = await HeritageRecord.create(recordPayload);
              contribution.heritageRecordId = publishedRecord._id;
            } else {
              throw createErr;
            }
          }
        }
      } else {
        if (targetRecordId) {
          const existingIdx = mockHeritageRecords.findIndex(
            (m) => String(m._id) === String(targetRecordId)
          );
          if (existingIdx !== -1) {
            publishedRecord = {
              ...mockHeritageRecords[existingIdx],
              ...recordPayload,
              updatedAt: new Date(),
            };
            mockHeritageRecords[existingIdx] = publishedRecord;
          } else {
            publishedRecord = {
              _id: targetRecordId,
              ...recordPayload,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            mockHeritageRecords.unshift(publishedRecord);
          }
        } else {
          publishedRecord = {
            _id: `hr_${Date.now()}`,
            ...recordPayload,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          mockHeritageRecords.unshift(publishedRecord);
        }
        contribution.heritageRecordId = publishedRecord._id;
      }

      // Mirror to mockStore and disk cache
      if (publishedRecord) {
        const pubObj = publishedRecord.toObject ? publishedRecord.toObject() : publishedRecord;
        const existingIdx = mockHeritageRecords.findIndex(
          (m) => m._id?.toString() === pubObj._id?.toString() || m.slug === pubObj.slug
        );
        if (existingIdx !== -1) {
          mockHeritageRecords[existingIdx] = pubObj;
        } else {
          mockHeritageRecords.unshift(pubObj);
        }
        saveMockStore();
      }
    }

    // 6. Update contribution record
    contribution.submissionStatus = decision;
    contribution.reviewedAt = new Date();
    if (reviewerObjectId && isDBConnected && mongoose.Types.ObjectId.isValid(reviewerObjectId)) {
      contribution.assignedReviewerId = reviewerObjectId;
    }

    if (contribution.save && typeof contribution.save === 'function') {
      await contribution.save();
    }

    // Update in mockContributions & disk store
    const mockIdx = mockContributions.findIndex(
      (m) => m._id?.toString() === contribution._id?.toString() || m._id === id
    );
    if (mockIdx !== -1) {
      mockContributions[mockIdx] = contribution.toObject ? contribution.toObject() : contribution;
    } else {
      mockContributions.unshift(contribution.toObject ? contribution.toObject() : contribution);
    }
    saveMockStore();

    // 7. Non-blocking Review Log
    let reviewRecord = null;
    try {
      if (isDBConnected && reviewerObjectId && mongoose.Types.ObjectId.isValid(reviewerObjectId) && mongoose.Types.ObjectId.isValid(contribution._id)) {
        reviewRecord = await Review.create({
          contributionId: contribution._id,
          reviewerId: reviewerObjectId,
          decision,
          comments: comments || 'Verified and approved by administration.',
          sourceAssessment: sourceAssessment || 'verified_primary',
          reviewedAt: new Date(),
        });
      }
    } catch (revErr) {
      console.warn('[Review Log] Skipped:', revErr.message);
    }

    // 8. Non-blocking Notification Dispatch
    try {
      let notifyRecipientId = null;
      const rawCId = contribution.contributorId?._id || contribution.contributorId;
      if (rawCId && mongoose.Types.ObjectId.isValid(rawCId)) {
        notifyRecipientId = rawCId;
      } else if (reviewerObjectId && mongoose.Types.ObjectId.isValid(reviewerObjectId)) {
        notifyRecipientId = reviewerObjectId;
      }

      if (isDBConnected && notifyRecipientId) {
        const titleMap = {
          approved: 'Content Approved & Published!',
          rejected: 'Content Submission Rejected',
          changes_requested: 'Changes Requested on Your Submission',
        };
        const notifTypeMap = {
          approved: 'content_approved',
          rejected: 'content_rejected',
          changes_requested: 'changes_requested',
        };
        await Notification.create({
          recipientId: notifyRecipientId,
          title: titleMap[decision] || 'Review Completed',
          message: `Review completed. Decision: ${decision.toUpperCase()}. Reviewer comments: "${comments}"`,
          notificationType: notifTypeMap[decision] || 'general',
          relatedRecordId: mongoose.Types.ObjectId.isValid(contribution._id) ? contribution._id : null,
        });
      }
    } catch (notifErr) {
      console.warn('[Notification] Dispatch skipped:', notifErr.message);
    }

    // 9. Non-blocking Audit Log
    try {
      await logAudit({
        req,
        actorId: reviewerObjectId || req.user?._id,
        action: `CONTRIBUTION_${decision.toUpperCase()}`,
        targetCollection: 'contributions',
        targetId: contribution._id,
        newValues: { decision, comments, publishedRecordId: publishedRecord?._id },
      });
    } catch (auditErr) {
      console.warn('[AuditLog] Skipped:', auditErr.message);
    }

    return res.json({
      success: true,
      message: `Contribution marked as ${decision} and published successfully.`,
      contribution,
      publishedRecord,
      review: reviewRecord,
    });
  } catch (err) {
    console.error('[Contribution Review Error]:', err);
    return res.status(500).json({ success: false, message: err.message || 'Error processing contribution review.' });
  }
};


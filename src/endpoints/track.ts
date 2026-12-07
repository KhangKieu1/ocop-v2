import type { Endpoint } from 'payload';
import { extractRequestIp } from '../hooks/writeAudit';
import { getDocPath, type DocPathCollection } from '../lib/paths';

const trackRateLimitMap = new Map<string, { count: number; resetAt: number }>();
const MAX_TRACK_PER_HOUR = 20;

export function normalizePhoneNumber(phone: string): string {
  const digits = phone.replace(/[^0-9+]/g, '');
  if (digits.startsWith('+84')) {
    return '0' + digits.slice(3);
  }
  if (digits.startsWith('84') && digits.length >= 11) {
    return '0' + digits.slice(2);
  }
  return digits;
}

function checkTrackRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = trackRateLimitMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    trackRateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return true;
  }
  if (entry.count >= MAX_TRACK_PER_HOUR) {
    return false;
  }
  entry.count += 1;
  return true;
}

const GENERIC_NOT_FOUND_RESPONSE = {
  error: 'Không tìm thấy hồ sơ tra cứu hoặc thông tin xác thực không khớp.',
};

export const trackEndpoint: Endpoint = {
  path: '/public/submissions/track',
  method: 'get',
  handler: async (req) => {
    const ip = extractRequestIp(req);
    if (!checkTrackRateLimit(ip)) {
      return Response.json(
        { error: 'Bạn đã tra cứu quá số lần cho phép (tối đa 20 lần/giờ). Vui lòng thử lại sau.' },
        { status: 429 },
      );
    }

    const url = new URL(req.url || 'http://localhost');
    const code = (url.searchParams.get('code') || '').trim().toUpperCase();
    const email = (url.searchParams.get('email') || '').trim().toLowerCase();
    const phone = normalizePhoneNumber(url.searchParams.get('phone') || '');

    if (!code || (!email && !phone)) {
      return Response.json(GENERIC_NOT_FOUND_RESPONSE, { status: 404 });
    }

    const found = await req.payload.find({
      collection: 'submissions',
      where: {
        trackingCode: { equals: code },
      },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });

    const submission = found.docs[0];
    if (!submission) {
      return Response.json(GENERIC_NOT_FOUND_RESPONSE, { status: 404 });
    }

    const storedEmail =
      typeof submission.senderEmail === 'string'
        ? submission.senderEmail.trim().toLowerCase()
        : '';
    const storedPhone =
      typeof submission.senderPhone === 'string'
        ? normalizePhoneNumber(submission.senderPhone)
        : '';

    const emailMatched = Boolean(email && storedEmail && email === storedEmail);
    const phoneMatched = Boolean(phone && storedPhone && phone === storedPhone);

    if (!emailMatched && !phoneMatched) {
      // Return identical 404 so attackers cannot enumerate tracking codes (Checklist E7)
      return Response.json(GENERIC_NOT_FOUND_RESPONSE, { status: 404 });
    }

    const status = submission.status as 'PENDING' | 'IN_REVIEW' | 'APPROVED' | 'REJECTED';

    if (status === 'PENDING' || status === 'IN_REVIEW') {
      return Response.json({
        status,
        message: 'Đang xử lý',
      });
    }

    if (status === 'REJECTED') {
      // Never expose internal rejectionNote or editorialNotes
      return Response.json({
        status: 'REJECTED',
        message: 'Chưa được chấp nhận',
      });
    }

    // status === 'APPROVED'
    let publicUrl: string | undefined;
    const convertedTo = submission.convertedTo as
      | { relationTo?: string; value?: number | string | Record<string, unknown> }
      | undefined;

    if (convertedTo?.relationTo && convertedTo?.value) {
      const targetId =
        typeof convertedTo.value === 'object' && 'id' in convertedTo.value
          ? (convertedTo.value as { id: number | string }).id
          : convertedTo.value;

      try {
        const targetDoc = await req.payload.findByID({
          collection: convertedTo.relationTo as 'articles',
          id: targetId as number | string,
          depth: 0,
          overrideAccess: true,
        });

        if (targetDoc && targetDoc._status === 'published' && targetDoc.isArchived !== true) {
          publicUrl = getDocPath(convertedTo.relationTo as DocPathCollection, {
            slug: typeof targetDoc.slug === 'string' ? targetDoc.slug : '',
            kind: 'kind' in targetDoc && typeof targetDoc.kind === 'string' ? targetDoc.kind : undefined,
          });
        }
      } catch {
        // Ignore if target document is not yet accessible
      }
    }

    return Response.json({
      status: 'APPROVED',
      ...(publicUrl ? { publicUrl } : {}),
      message: publicUrl ? 'Đã xuất bản' : 'Đã duyệt, đang hoàn thiện',
    });
  },
};

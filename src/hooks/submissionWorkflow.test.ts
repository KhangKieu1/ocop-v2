import { describe, expect, it, vi } from 'vitest';
import {
  calculatePurgeDate,
  generateTrackingCodeString,
  submissionAfterChangeWorkflow,
  submissionBeforeValidate,
} from './submissionWorkflow';

describe('submissionWorkflow utilities & hooks', () => {
  it('generates trackingCode matching OCOP-YYYYMMDD-XXXX format', () => {
    const fixedDate = new Date('2026-11-15T10:00:00Z');
    const code = generateTrackingCodeString(fixedDate);
    expect(code).toMatch(/^OCOP-20261115-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{4}$/);
  });

  it('clamps retentionMonths between 3 and 6 when computing purgeAt', () => {
    const base = new Date('2026-01-15T00:00:00.000Z');
    const purge3 = new Date(calculatePurgeDate(1, base));
    expect(purge3.getUTCMonth()).toBe(3); // April (0-indexed 3)

    const purge6 = new Date(calculatePurgeDate(12, base));
    expect(purge6.getUTCMonth()).toBe(6); // July (0-indexed 6)
  });

  it('requires rejectionCategory when status transitions to REJECTED', async () => {
    await expect(
      submissionBeforeValidate({
        data: { status: 'REJECTED' },
        originalDoc: { status: 'IN_REVIEW' },
        operation: 'update',
        req: { user: { id: 1, role: 'editor' } } as never,
        collection: {} as never,
        context: {},
      }),
    ).rejects.toThrow(/Lý do từ chối/);
  });

  it('sets purgeAt when REJECTED with valid rejectionCategory and clears purgeAt on restore', async () => {
    const rejectedData = await submissionBeforeValidate({
      data: { status: 'REJECTED', rejectionCategory: 'SPAM_AD', retentionMonths: 4 },
      originalDoc: { status: 'IN_REVIEW' },
      operation: 'update',
      req: { user: { id: 2, role: 'editor' } } as never,
      collection: {} as never,
      context: {},
    });

    expect(rejectedData?.purgeAt).toBeDefined();
    expect(rejectedData?.retentionMonths).toBe(4);

    const restoredData = await submissionBeforeValidate({
      data: { status: 'IN_REVIEW' },
      originalDoc: { status: 'REJECTED', purgeAt: rejectedData?.purgeAt },
      operation: 'update',
      req: { user: { id: 2, role: 'editor' } } as never,
      collection: {} as never,
      context: {},
    });

    expect(restoredData?.purgeAt).toBeNull();
  });

  it('creates a draft in targetCollection when status transitions to APPROVED', async () => {
    const createMock = vi.fn().mockResolvedValue({ id: 777 });
    const updateMock = vi.fn().mockImplementation(async ({ data }) => ({
      id: 10,
      trackingCode: 'OCOP-20261113-ABCD',
      ...data,
    }));

    const mockReq = {
      user: { id: 5, role: 'editor' },
      context: {},
      headers: new Headers(),
      payload: {
        create: createMock,
        update: updateMock,
      },
    };

    const result = await submissionAfterChangeWorkflow({
      doc: {
        id: 10,
        trackingCode: 'OCOP-20261113-ABCD',
        type: 'ARTICLE',
        targetCollection: 'articles',
        targetKind: 'STORY',
        title: 'Câu chuyện Trà Shan Tuyết cổ thụ',
        summary: 'Hành trình gìn giữ giống trà cổ thụ trên đỉnh Tây Côn Lĩnh.',
        contentText: 'Đoạn 1 về trà cổ thụ.\n\nĐoạn 2 về nghệ nhân.',
        senderName: 'Nguyễn Văn A',
        status: 'APPROVED',
      },
      previousDoc: {
        id: 10,
        status: 'IN_REVIEW',
      },
      data: {
        status: 'APPROVED',
      },
      operation: 'update',
      req: mockReq as never,
      collection: { slug: 'submissions' } as never,
      context: {},
    });

    expect(createMock).toHaveBeenCalledWith(
      expect.objectContaining({
        collection: 'articles',
        draft: true,
        overrideAccess: true,
        data: expect.objectContaining({
          title: 'Câu chuyện Trà Shan Tuyết cổ thụ',
          kind: 'STORY',
          topic: 'CULTURE',
          _status: 'draft',
          sourceSubmission: 10,
        }),
      }),
    );

    expect(result.convertedTo).toEqual({
      relationTo: 'articles',
      value: 777,
    });
  });
});

import { describe, expect, it } from 'vitest';
import {
  contentAccess,
  isAdmin,
  isEditorOrAbove,
  isOwnDraft,
  isStaff,
  noDelete,
  publicReadPublished,
} from './index';
import { blockContributorPublish } from '../hooks/blockContributorPublish';

describe('Access Control Matrix (Section 3.3)', () => {
  it('never allows deleting public content even for admin', () => {
    expect(noDelete()).toBe(false);
    expect(contentAccess.delete?.({ req: { user: { id: 1, role: 'admin' } } } as never)).toBe(false);
  });

  it('restricts isAdmin to admin role only', () => {
    expect(isAdmin({ req: { user: { id: 1, role: 'admin' } } } as never)).toBe(true);
    expect(isAdmin({ req: { user: { id: 2, role: 'editor' } } } as never)).toBe(false);
    expect(isAdmin({ req: { user: { id: 3, role: 'contributor' } } } as never)).toBe(false);
    expect(isAdmin({ req: { user: null } } as never)).toBe(false);
  });

  it('allows editor and admin in isEditorOrAbove', () => {
    expect(isEditorOrAbove({ req: { user: { id: 1, role: 'admin' } } } as never)).toBe(true);
    expect(isEditorOrAbove({ req: { user: { id: 2, role: 'editor' } } } as never)).toBe(true);
    expect(isEditorOrAbove({ req: { user: { id: 3, role: 'contributor' } } } as never)).toBe(
      false,
    );
  });

  it('allows any authenticated user in isStaff', () => {
    expect(isStaff({ req: { user: { id: 3, role: 'contributor' } } } as never)).toBe(true);
    expect(isStaff({ req: { user: null } } as never)).toBe(false);
  });

  it('restricts contributor update to own draft only (isOwnDraft)', () => {
    expect(isOwnDraft({ req: { user: { id: 1, role: 'admin' } } } as never)).toBe(true);
    expect(isOwnDraft({ req: { user: { id: 2, role: 'editor' } } } as never)).toBe(true);
    expect(isOwnDraft({ req: { user: { id: 42, role: 'contributor' } } } as never)).toEqual({
      and: [
        { createdBy: { equals: 42 } },
        { _status: { equals: 'draft' } },
      ],
    });
    expect(isOwnDraft({ req: { user: null } } as never)).toBe(false);
  });

  it('filters publicReadPublished for anonymous, contributor, and editor/admin', () => {
    expect(publicReadPublished({ req: { user: null } } as never)).toEqual({
      and: [
        { _status: { equals: 'published' } },
        { isArchived: { not_equals: true } },
      ],
    });

    expect(
      publicReadPublished({ req: { user: { id: 99, role: 'contributor' } } } as never),
    ).toEqual({
      or: [
        { createdBy: { equals: 99 } },
        {
          and: [
            { _status: { equals: 'published' } },
            { isArchived: { not_equals: true } },
          ],
        },
      ],
    });

    expect(publicReadPublished({ req: { user: { id: 2, role: 'editor' } } } as never)).toBe(true);
  });

  it('blocks contributor from publishing via blockContributorPublish hook (403)', () => {
    expect(() =>
      blockContributorPublish({
        data: { title: 'Test', _status: 'published' },
        req: { user: { id: 10, role: 'contributor' } } as never,
        operation: 'update',
        originalDoc: {},
        collection: {} as never,
        context: {},
      }),
    ).toThrow(/Bạn không có quyền xuất bản/);

    const draftData = blockContributorPublish({
      data: { title: 'Test' },
      req: { user: { id: 10, role: 'contributor' } } as never,
      operation: 'create',
      originalDoc: undefined,
      collection: {} as never,
      context: {},
    });
    expect(draftData?._status).toBe('draft');
  });
});

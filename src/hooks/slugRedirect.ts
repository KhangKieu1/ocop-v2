import type { CollectionAfterChangeHook } from 'payload';
import { getDocPath, type DocPathCollection } from '../lib/paths';

export const slugRedirect: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
  collection,
}) => {
  if (!previousDoc || previousDoc._status !== 'published') {
    return doc;
  }

  const oldPath = getDocPath(collection.slug as DocPathCollection, {
    slug: previousDoc.slug,
    kind: previousDoc.kind,
    key: previousDoc.key,
  });
  const newPath = getDocPath(collection.slug as DocPathCollection, {
    slug: doc.slug,
    kind: doc.kind,
    key: doc.key,
  });

  if (!oldPath || !newPath || oldPath === newPath) {
    return doc;
  }

  // 1. Prevent circular redirect: remove any redirect whose `from` equals `newPath`
  const circularRedirects = await req.payload.find({
    collection: 'redirects',
    where: {
      from: { equals: newPath },
    },
    limit: 50,
    depth: 0,
    req,
    overrideAccess: true,
  });

  for (const circular of circularRedirects.docs) {
    await req.payload.delete({
      collection: 'redirects',
      id: circular.id,
      req,
      overrideAccess: true,
    });
  }

  // 2. Flatten redirect chains: update any existing redirect pointing `to: oldPath` -> `to: newPath`
  const chainedRedirects = await req.payload.find({
    collection: 'redirects',
    where: {
      to: { equals: oldPath },
    },
    limit: 100,
    depth: 0,
    req,
    overrideAccess: true,
  });

  for (const chained of chainedRedirects.docs) {
    if (chained.from !== newPath) {
      await req.payload.update({
        collection: 'redirects',
        id: chained.id,
        data: {
          to: newPath,
        },
        req,
        overrideAccess: true,
      });
    }
  }

  // 3. Upsert redirect `oldPath -> newPath`
  const existingFrom = await req.payload.find({
    collection: 'redirects',
    where: {
      from: { equals: oldPath },
    },
    limit: 1,
    depth: 0,
    req,
    overrideAccess: true,
  });

  const existingDoc = existingFrom.docs[0];
  if (existingDoc) {
    await req.payload.update({
      collection: 'redirects',
      id: existingDoc.id,
      data: {
        to: newPath,
        type: '301',
      },
      req,
      overrideAccess: true,
    });
  } else {
    await req.payload.create({
      collection: 'redirects',
      data: {
        from: oldPath,
        to: newPath,
        type: '301',
        createdBy: req.user?.id,
      },
      req,
      overrideAccess: true,
    });
  }

  return doc;
};

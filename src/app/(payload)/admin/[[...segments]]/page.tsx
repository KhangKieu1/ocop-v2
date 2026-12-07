/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
import type { Metadata } from 'next';
import config from '@payload-config';
import { generatePageMetadata, RootPage } from '@payloadcms/next/views';
import { adminCreatePresetStorage } from '@/lib/adminPresetContext';
import { importMap } from '../importMap.js';

type Args = {
  params: Promise<{
    segments: string[];
  }>;
  searchParams: Promise<{
    [key: string]: string | string[];
  }>;
};

export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params, searchParams });

const Page = async ({ params, searchParams }: Args) => {
  const resolvedSearch = await searchParams;
  const rawPreset = resolvedSearch?.preset;
  const rawTopic = resolvedSearch?.topic;
  const preset = Array.isArray(rawPreset) ? rawPreset[0] : rawPreset;
  const topic = Array.isArray(rawTopic) ? rawTopic[0] : rawTopic;

  if (preset || topic) {
    return adminCreatePresetStorage.run({ preset, topic }, () =>
      RootPage({ config, params, searchParams, importMap }),
    );
  }

  return RootPage({ config, params, searchParams, importMap });
};

export default Page;

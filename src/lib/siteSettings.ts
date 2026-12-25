import { load as loadYaml } from 'js-yaml';
import rawSiteSettings from '../content/site/index.yaml?raw';

export type MemoryRecord = {
  title: string;
  startDate: string | Date;
  content?: string;
};

type SiteSettings = {
  memoryRecords?: unknown;
};

const loadedSettings = loadYaml(rawSiteSettings) as SiteSettings | null;

export const memoryRecords = Array.isArray(loadedSettings?.memoryRecords)
  ? loadedSettings.memoryRecords.filter((value): value is MemoryRecord => (
      typeof value === 'object'
      && value !== null
      && typeof (value as MemoryRecord).title === 'string'
      && Boolean((value as MemoryRecord).startDate)
    ))
  : [];

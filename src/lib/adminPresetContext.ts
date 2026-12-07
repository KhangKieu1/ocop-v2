import { AsyncLocalStorage } from 'node:async_hooks';

export interface AdminCreatePresetStore {
  preset?: string;
  topic?: string;
}

export const adminCreatePresetStorage = new AsyncLocalStorage<AdminCreatePresetStore>();

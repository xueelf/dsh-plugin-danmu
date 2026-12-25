import { useSyncExternalStore } from 'react';
import type {
  EventSettings,
  EventSettingsStore,
} from '../stores/event-settings-store';

/** 订阅事件级弹幕设置。 */
export function useEventSettings(store: EventSettingsStore): EventSettings {
  return useSyncExternalStore(store.subscribe, store.getSnapshot);
}

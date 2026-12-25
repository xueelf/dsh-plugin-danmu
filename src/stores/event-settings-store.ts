/**
 * 事件级弹幕设置：每个事件是否发送，以及发送位置。
 *
 * 与展示设置分开存储，不进入 settings-store。
 * 未接入和只处理的事件强制关闭，持久化数据损坏时回退默认。
 */

import {
  type DanmuEventDefinition,
  type DanmuPosition,
  DANMU_EVENTS,
  isDanmuPosition,
} from '../conversation/event-catalog';

/** 单个事件的设置。 */
export interface EventSetting {
  readonly enabled: boolean;
  readonly position: DanmuPosition;
}

/** 全部事件的设置，按事件名索引。 */
export type EventSettings = Readonly<Record<string, EventSetting>>;

/** 设置保存在本机浏览器里，不进入 profile 或会话记录。 */
export const EVENT_SETTINGS_STORAGE_KEY = 'dsh-plugin-danmu:events';

/** 只用到读取和写入的存储接口，便于测试替换。 */
export interface EventSettingsStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** 设置存储，形状满足 `useSyncExternalStore`。 */
export interface EventSettingsStore {
  getSnapshot(): EventSettings;
  subscribe(listener: () => void): () => void;
  update(key: string, patch: Partial<EventSetting>): void;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** 一个事件的默认设置。只有已接入的事件默认开启。 */
function defaultSetting(event: DanmuEventDefinition): EventSetting {
  return {
    enabled: event.status === 'enabled',
    position: event.defaultPosition,
  };
}

/** 全部事件的默认设置。 */
export const DEFAULT_EVENT_SETTINGS: EventSettings = Object.fromEntries(
  DANMU_EVENTS.map(event => [event.key, defaultSetting(event)]),
);

/** 把任意输入收窄成完整的事件设置。 */
export function normaliseEventSettings(value: unknown): EventSettings {
  const record = isRecord(value) ? value : {};
  const settings: Record<string, EventSetting> = {};

  for (const event of DANMU_EVENTS) {
    const raw = record[event.key];
    const item = isRecord(raw) ? raw : {};
    const enabled =
      event.status === 'enabled' && typeof item.enabled === 'boolean'
        ? item.enabled
        : defaultSetting(event).enabled;
    const position = isDanmuPosition(item.position)
      ? item.position
      : event.defaultPosition;

    settings[event.key] = { enabled, position };
  }
  return settings;
}

function sameSettings(left: EventSettings, right: EventSettings): boolean {
  for (const event of DANMU_EVENTS) {
    const a = left[event.key];
    const b = right[event.key];

    if (
      a === undefined ||
      b === undefined ||
      a.enabled !== b.enabled ||
      a.position !== b.position
    ) {
      return false;
    }
  }
  return true;
}

function loadSettings(storage: EventSettingsStorage): EventSettings {
  const raw = storage.getItem(EVENT_SETTINGS_STORAGE_KEY);

  if (raw === null) {
    return { ...DEFAULT_EVENT_SETTINGS };
  }

  try {
    return normaliseEventSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_EVENT_SETTINGS };
  }
}

function saveSettings(
  storage: EventSettingsStorage,
  settings: EventSettings,
): void {
  storage.setItem(EVENT_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

/** 创建设置存储，默认读写本机 `localStorage`。 */
export function createEventSettingsStore(
  storage: EventSettingsStorage = localStorage,
): EventSettingsStore {
  let current = loadSettings(storage);

  const listeners = new Set<() => void>();
  const commit = (next: EventSettings): void => {
    if (sameSettings(current, next)) {
      return;
    }
    current = next;
    saveSettings(storage, next);

    for (const listener of listeners) {
      listener();
    }
  };
  return {
    getSnapshot: () => current,
    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
    update(key, patch) {
      const event = DANMU_EVENTS.find(item => item.key === key);

      if (event === undefined || event.status !== 'enabled') {
        return;
      }
      const previous = current[key] ?? defaultSetting(event);
      const next = normaliseEventSettings({
        ...current,
        [key]: {
          enabled: patch.enabled ?? previous.enabled,
          position: patch.position ?? previous.position,
        },
      });

      commit(next);
    },
  };
}

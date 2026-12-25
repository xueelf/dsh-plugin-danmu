import { expect, test } from 'bun:test';
import {
  createEventSettingsStore,
  DEFAULT_EVENT_SETTINGS,
  EVENT_SETTINGS_STORAGE_KEY,
  normaliseEventSettings,
} from '#/stores/event-settings-store';

class MemoryStorage {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}
test('默认事件设置', () => {
  const store = createEventSettingsStore(new MemoryStorage());

  expect(store.getSnapshot()).toEqual(DEFAULT_EVENT_SETTINGS);
  expect(store.getSnapshot()['turn/start']).toEqual({
    enabled: true,
    position: 'top',
  });
  expect(store.getSnapshot()['tool/result']).toEqual({
    enabled: false,
    position: 'roll',
  });
  expect(store.getSnapshot()['step/end']).toEqual({
    enabled: false,
    position: 'roll',
  });
});
test('读取已保存事件设置', () => {
  const storage = new MemoryStorage();

  storage.setItem(
    EVENT_SETTINGS_STORAGE_KEY,
    JSON.stringify({
      'turn/start': { enabled: false, position: 'bottom' },
    }),
  );

  const store = createEventSettingsStore(storage);

  expect(store.getSnapshot()['turn/start']).toEqual({
    enabled: false,
    position: 'bottom',
  });
  expect(store.getSnapshot()['tool/call']).toEqual({
    enabled: true,
    position: 'roll',
  });
});
test('非法 JSON 回退默认', () => {
  const storage = new MemoryStorage();

  storage.setItem(EVENT_SETTINGS_STORAGE_KEY, '{');
  expect(createEventSettingsStore(storage).getSnapshot()).toEqual(
    DEFAULT_EVENT_SETTINGS,
  );
});
test('未接入和只处理的事件不能被开启', () => {
  expect(
    normaliseEventSettings({
      'tool/result': { enabled: true, position: 'top' },
      'step/end': { enabled: true, position: 'top' },
    }),
  ).toMatchObject({
    'tool/result': { enabled: false, position: 'top' },
    'step/end': { enabled: false, position: 'top' },
  });
});
test('位置只接受三档', () => {
  expect(
    normaliseEventSettings({
      'turn/start': { enabled: true, position: 'side' },
    })['turn/start'],
  ).toEqual({ enabled: true, position: 'top' });
});
test('未知事件被忽略', () => {
  expect(
    normaliseEventSettings({
      'unknown/event': { enabled: true, position: 'top' },
    })['unknown/event'],
  ).toBeUndefined();
});
test('更新持久化并通知', () => {
  const storage = new MemoryStorage();
  const store = createEventSettingsStore(storage);

  let changes = 0;

  store.subscribe(() => {
    changes += 1;
  });
  store.update('turn/start', { enabled: false, position: 'bottom' });
  expect(store.getSnapshot()['turn/start']).toEqual({
    enabled: false,
    position: 'bottom',
  });
  expect(changes).toBe(1);
  expect(
    JSON.parse(storage.getItem(EVENT_SETTINGS_STORAGE_KEY) ?? '{}')[
      'turn/start'
    ],
  ).toEqual({ enabled: false, position: 'bottom' });
});
test('未接入事件更新被忽略', () => {
  const store = createEventSettingsStore(new MemoryStorage());

  let changes = 0;

  store.subscribe(() => {
    changes += 1;
  });
  store.update('tool/result', { enabled: true });
  expect(store.getSnapshot()['tool/result']).toEqual({
    enabled: false,
    position: 'roll',
  });
  expect(changes).toBe(0);
});
test('重复更新不通知', () => {
  const store = createEventSettingsStore(new MemoryStorage());

  let changes = 0;

  store.subscribe(() => {
    changes += 1;
  });
  store.update('turn/start', { enabled: false });
  store.update('turn/start', { enabled: false });
  expect(changes).toBe(1);
});
test('取消订阅', () => {
  const store = createEventSettingsStore(new MemoryStorage());

  let changes = 0;

  const unsubscribe = store.subscribe(() => {
    changes += 1;
  });

  unsubscribe();
  store.update('turn/start', { enabled: false });
  expect(changes).toBe(0);
});

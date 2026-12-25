import { expect, test } from 'bun:test';
import {
  DANMU_EVENT_GROUPS,
  DANMU_EVENTS,
  isDanmuPosition,
} from '#/conversation/event-catalog';
import { en } from '#/locales/en';
import { zh } from '#/locales/zh';

const enText: Record<string, string> = en;
const zhText: Record<string, string> = zh;

test('事件全集与官方分组', () => {
  expect(DANMU_EVENTS).toHaveLength(66);
  expect(new Set(DANMU_EVENTS.map(event => event.key)).size).toBe(66);
  expect(DANMU_EVENTS.filter(event => event.group === 'surface')).toHaveLength(
    5,
  );
  expect(
    DANMU_EVENTS.filter(event => event.group === 'projection'),
  ).toHaveLength(1);
  expect(DANMU_EVENTS.filter(event => event.group === 'log')).toHaveLength(59);
  expect(DANMU_EVENTS.filter(event => event.group === 'live')).toHaveLength(1);
  expect(DANMU_EVENT_GROUPS).toHaveLength(4);
});
test('接入状态', () => {
  expect(DANMU_EVENTS.filter(event => event.status === 'enabled')).toHaveLength(
    9,
  );
  expect(
    DANMU_EVENTS.filter(event => event.status === 'processed'),
  ).toHaveLength(1);
  expect(DANMU_EVENTS.filter(event => event.status === 'pending')).toHaveLength(
    56,
  );
});
test('每个事件都有中英文触发条件', () => {
  for (const event of DANMU_EVENTS) {
    expect(enText[event.key]?.length).toBeGreaterThan(0);
    expect(zhText[event.key]?.length).toBeGreaterThan(0);
  }
});
test('位置只接受三档', () => {
  expect(isDanmuPosition('roll')).toBe(true);
  expect(isDanmuPosition('top')).toBe(true);
  expect(isDanmuPosition('bottom')).toBe(true);
  expect(isDanmuPosition('side')).toBe(false);
  expect(isDanmuPosition(null)).toBe(false);
});

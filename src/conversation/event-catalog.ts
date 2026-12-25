/**
 * 弹幕事件的官方清单。
 *
 * 事件名取自 `@deepseek-ai/dsh-session` 的 `KNOWN_SESSION_EVENT_TYPES`，
 * `assistant/live-chunk` 是 Client 实时流，不在这个集合里，单独列为 live。
 * 分组只使用官方硬标识：SURFACE、MESSAGE_PROJECTION、KNOWN、LIVE。
 */

/** 官方来源分组。 */
export type DanmuEventGroup = 'surface' | 'projection' | 'log' | 'live';

/** 事件在弹幕里的接入状态。 */
export type DanmuEventStatus = 'enabled' | 'pending' | 'processed';

/** 弹幕发送位置。 */
export type DanmuPosition = 'roll' | 'top' | 'bottom';

/** 一个可配置的弹幕事件。 */
export interface DanmuEventDefinition {
  readonly key: string;
  readonly group: DanmuEventGroup;
  readonly status: DanmuEventStatus;
  readonly defaultPosition: DanmuPosition;
}

/** 位置下拉的三档，顺序与设置页一致。 */
export const DANMU_POSITIONS = ['roll', 'top', 'bottom'] as const;

/** 收窄任意输入为一个弹幕位置。 */
export function isDanmuPosition(value: unknown): value is DanmuPosition {
  return value === 'roll' || value === 'top' || value === 'bottom';
}

/** 全部事件，先按官方分组，再按官方事件名。 */
export const DANMU_EVENTS: readonly DanmuEventDefinition[] = [
  {
    key: 'system/message',
    group: 'surface',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'developer/message',
    group: 'surface',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'user/message',
    group: 'surface',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'assistant/message',
    group: 'surface',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'tool/result',
    group: 'surface',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'image/offload',
    group: 'projection',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'action-cards/decision',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'agent-preset/selected',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'agent/inbox/spliced',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'approval/asked',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'approval/decided',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'approval/policy',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'assistant/attempt',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'command/done',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'command/run',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'compaction/end',
    group: 'log',
    status: 'enabled',
    defaultPosition: 'top',
  },
  {
    key: 'compaction/prune',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'compaction/start',
    group: 'log',
    status: 'enabled',
    defaultPosition: 'top',
  },
  {
    key: 'compaction/summary',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'deliverables/presented',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'feedback/message-delete',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'feedback/message-put',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'feedback/record',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'goal/change',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'hook/invoked',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'hook/result',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'job/registered',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'job/settled',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'llm/retry',
    group: 'log',
    status: 'enabled',
    defaultPosition: 'top',
  },
  {
    key: 'llm/retry-started',
    group: 'log',
    status: 'enabled',
    defaultPosition: 'top',
  },
  {
    key: 'model/selection',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'permission/preset',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'plan/mode',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'request/context',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'request/header',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'sandbox/mode',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'schedule/change',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'session-log-deepseek/delivery-accepted',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'session/end-seed',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'session/title',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'session/title-llm-request',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'step/end',
    group: 'log',
    status: 'processed',
    defaultPosition: 'roll',
  },
  {
    key: 'step/start',
    group: 'log',
    status: 'enabled',
    defaultPosition: 'top',
  },
  {
    key: 'subagent/catalog',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'subagent/descriptor',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'subagent/model-selection-policy',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'team/member',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'team/message/delivered',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'team/message/queued',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'team/mode',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'team/task',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'todo/write',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'tool-workflow/agent-end',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'tool-workflow/agent-start',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'tool-workflow/run-end',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'tool-workflow/run-start',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'tool/call',
    group: 'log',
    status: 'enabled',
    defaultPosition: 'roll',
  },
  {
    key: 'tool/ptc-dispatch',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'tool/ptc-dispatch-start',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'turn/end',
    group: 'log',
    status: 'enabled',
    defaultPosition: 'top',
  },
  {
    key: 'turn/start',
    group: 'log',
    status: 'enabled',
    defaultPosition: 'top',
  },
  {
    key: 'web/deepseek-search-llm-request',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'working-directory/change',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'workspace-root/change',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'workspace/changes',
    group: 'log',
    status: 'pending',
    defaultPosition: 'roll',
  },
  {
    key: 'assistant/live-chunk',
    group: 'live',
    status: 'enabled',
    defaultPosition: 'roll',
  },
];

const GROUP_LABEL_KEYS: Readonly<Record<DanmuEventGroup, string>> = {
  surface: 'groupSurface',
  projection: 'groupProjection',
  log: 'groupLog',
  live: 'groupLive',
};

/** 设置页的分组，组内事件顺序与 {@link DANMU_EVENTS} 一致。 */
export const DANMU_EVENT_GROUPS = (
  ['surface', 'projection', 'log', 'live'] as const
).map(group => ({
  id: group,
  labelKey: GROUP_LABEL_KEYS[group],
  events: DANMU_EVENTS.filter(event => event.group === group),
}));

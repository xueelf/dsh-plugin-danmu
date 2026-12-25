/** 弹幕设置面板的英文文案。 */
export const en = {
  open: 'Danmu settings',
  settingsNav: 'Danmu',
  displayArea: 'Display area',
  density: 'Density',
  densityNormal: 'Normal',
  densityMore: 'More',
  densityOverlap: 'Overlap',
  opacity: 'Opacity',
  fontSize: 'Font size',
  speed: 'Speed',
  speedExtremelySlow: 'Very slow',
  speedSlower: 'Slow',
  speedModerate: 'Medium',
  speedFaster: 'Fast',
  speedExtremelyFast: 'Very fast',
  reset: 'Restore default settings',
  eventsTitle: 'Event danmu',
  eventsIntro: 'Control whether each event sends danmu and where it appears.',
  eventsNote: 'Selections are saved. Event emission is not wired yet.',
  groupSurface: 'Surface events',
  groupProjection: 'Message projection',
  groupLog: 'Log events',
  groupLive: 'Live stream',
  positionLabel: 'Danmu position',
  positionHint: 'Choose where this event sends danmu.',
  positionRoll: 'Scroll',
  positionTop: 'Top',
  positionBottom: 'Bottom',
  sendSwitch: 'Send danmu',
  statusPending: 'Not connected',
  statusProcessed: 'Processed only',
  'system/message':
    'Fires when the rendered system prompt is written. Not sent.',
  'developer/message':
    'Fires when a developer message or tool change is written. Not sent.',
  'user/message': 'Fires when a user message is written. Not sent.',
  'assistant/message':
    'Fires when the assistant final message is recorded. Not sent.',
  'tool/result': 'Fires when a tool returns a result. Not connected.',
  'image/offload':
    'Fires when an over-budget image is replaced. Not connected.',
  'action-cards/decision':
    'Fires when the user makes an action-card decision. Not connected.',
  'agent-preset/selected':
    'Fires when a session selects another agent preset. Not connected.',
  'agent/inbox/spliced':
    'Fires when context is spliced into the agent inbox. Not sent.',
  'approval/asked': 'Fires when user approval is requested. Not connected.',
  'approval/decided': 'Fires when an approval is decided. Not connected.',
  'approval/policy': 'Fires when the approval policy changes. Not connected.',
  'assistant/attempt':
    'Fires when a model attempt ends without a final message. Not connected.',
  'command/done': 'Fires when a slash command completes. Not connected.',
  'command/run': 'Fires when a slash command starts. Not connected.',
  'compaction/end': 'Fires when context compaction ends, successfully or not.',
  'compaction/prune': 'Fires when tool results are pruned. Not connected.',
  'compaction/start': 'Fires when context compaction starts.',
  'compaction/summary':
    'Fires when a compaction summary request settles. Not connected.',
  'deliverables/presented':
    'Fires when deliverables are presented. Not connected.',
  'feedback/message-delete':
    'Fires when message feedback is deleted. Not connected.',
  'feedback/message-put':
    'Fires when message feedback is written. Not connected.',
  'feedback/record':
    'Fires when the user submits message feedback. Not connected.',
  'goal/change': 'Fires when a goal changes. Not connected.',
  'hook/invoked': 'Fires when a plugin hook is invoked. Not connected.',
  'hook/result': 'Fires when a plugin hook returns. Not connected.',
  'job/registered': 'Fires when a background job is registered. Not connected.',
  'job/settled': 'Fires when a background job settles. Not connected.',
  'llm/retry': 'Fires when a model request fails and waits to retry.',
  'llm/retry-started': 'Fires when a model request retry starts.',
  'model/selection': 'Fires when the session model changes. Not connected.',
  'permission/preset':
    'Fires when the permission preset changes. Not connected.',
  'plan/mode': 'Fires when plan mode toggles. Not connected.',
  'request/context': 'Fires when request route metadata is written. Not sent.',
  'request/header':
    'Fires when a request header snapshot is written. Not sent.',
  'sandbox/mode': 'Fires when the sandbox mode changes. Not connected.',
  'schedule/change': 'Fires when scheduled tasks change. Not connected.',
  'session-log-deepseek/delivery-accepted':
    'Fires when session log delivery is accepted. Not sent.',
  'session/end-seed': 'Fires when fork or seed history ends. Not sent.',
  'session/title': 'Fires when a session title is written. Not connected.',
  'session/title-llm-request':
    'Fires when a title-generation request settles. Not connected.',
  'step/end': 'Fires when a step ends. Used only to flush live reasoning.',
  'step/start': 'Fires when a step starts.',
  'subagent/catalog': 'Fires when the subagent catalog changes. Not connected.',
  'subagent/descriptor':
    'Fires when a subagent descriptor is written. Not connected.',
  'subagent/model-selection-policy':
    'Fires when a subagent model policy changes. Not connected.',
  'team/member': 'Fires when team membership changes. Not connected.',
  'team/message/delivered':
    'Fires when a team message is delivered. Not connected.',
  'team/message/queued': 'Fires when a team message is queued. Not connected.',
  'team/mode': 'Fires when Team mode is enabled or disabled. Not connected.',
  'team/task': 'Fires when a team task changes. Not connected.',
  'todo/write': 'Fires when the todo list is written. Not connected.',
  'tool-workflow/agent-end':
    'Fires when a workflow subagent ends. Not connected.',
  'tool-workflow/agent-start':
    'Fires when a workflow subagent starts. Not connected.',
  'tool-workflow/run-end': 'Fires when a workflow run ends. Not connected.',
  'tool-workflow/run-start': 'Fires when a workflow run starts. Not connected.',
  'tool/call': 'Fires when a tool call starts.',
  'tool/ptc-dispatch': 'Fires when a PTC sub-dispatch ends. Not connected.',
  'tool/ptc-dispatch-start':
    'Fires when a PTC sub-dispatch starts. Not connected.',
  'turn/end': 'Fires when a turn ends.',
  'turn/start': 'Fires when a turn starts.',
  'web/deepseek-search-llm-request':
    'Fires when the DeepSeek search request settles. Not sent.',
  'working-directory/change':
    'Fires when the working directory changes. Not connected.',
  'workspace-root/change':
    'Fires when the Session working directory or execution host changes. Not connected.',
  'workspace/changes':
    'Fires when workspace file changes are recorded. Not connected.',
  'assistant/live-chunk': 'Fires while the model streams reasoning text.',
} as const;

export type SettingsKey = keyof typeof en;

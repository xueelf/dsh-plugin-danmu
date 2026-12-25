import {
  type CSSProperties,
  type ReactElement,
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  type DanmuEventDefinition,
  type DanmuPosition,
  DANMU_EVENT_GROUPS,
  DANMU_POSITIONS,
} from '../conversation/event-catalog';
import { useEventSettings } from '../hooks/use-event-settings';
import type { Translate } from '../locales';
import type {
  EventSetting,
  EventSettingsStore,
} from '../stores/event-settings-store';

const POSITION_LABEL_KEYS: Readonly<Record<DanmuPosition, string>> = {
  roll: 'positionRoll',
  top: 'positionTop',
  bottom: 'positionBottom',
};

function ChevronDownIcon(): ReactElement {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon(): ReactElement {
  return (
    <svg
      className="dsh-danmu-menu-check"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path d="M3.5 8.5l3 3 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface PositionMenuProps {
  readonly eventKey: string;
  readonly value: DanmuPosition;
  readonly onChange: (value: DanmuPosition) => void;
  readonly t: Translate;
}

/** 官方 permission 行的 select 样式：28px trigger 加下拉菜单。 */
function PositionMenu({
  eventKey,
  value,
  onChange,
  t,
}: PositionMenuProps): ReactElement {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      setPosition(null);

      return;
    }
    const trigger = triggerRef.current;
    const menu = menuRef.current;

    if (trigger === null || menu === null) {
      return;
    }
    const anchor = trigger.getBoundingClientRect();
    const rect = menu.getBoundingClientRect();
    const margin = 12;
    const top =
      anchor.bottom + 4 + rect.height > window.innerHeight - margin
        ? anchor.top - rect.height - 4
        : anchor.bottom + 4;
    const left = Math.max(
      margin,
      Math.min(
        anchor.right - rect.width,
        window.innerWidth - rect.width - margin,
      ),
    );

    setPosition({ top, left });
  }, [open]);
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const close = (): void => {
      setOpen(false);
    };
    const onPointerDown = (event: PointerEvent): void => {
      const target = event.target;

      if (!(target instanceof Node)) {
        return;
      }

      if (rootRef.current?.contains(target) === true) {
        return;
      }
      close();
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') {
        return;
      }
      event.preventDefault();
      close();
      triggerRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', close);
    window.addEventListener('scroll', close, true);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', close);
      window.removeEventListener('scroll', close, true);
    };
  }, [open]);
  useEffect(() => {
    if (!open || position === null) {
      return;
    }
    const menu = menuRef.current;
    const selected = menu?.querySelector<HTMLButtonElement>(
      '[role="menuitemradio"][aria-checked="true"]',
    );
    const first = menu?.querySelector<HTMLButtonElement>(
      '[role="menuitemradio"]',
    );

    (selected ?? first)?.focus();
  }, [open, position]);

  const choose = (next: DanmuPosition): void => {
    onChange(next);
    setOpen(false);
    triggerRef.current?.focus();
  };
  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    if (event.key === 'Tab') {
      setOpen(false);

      return;
    }

    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }
    const menu = menuRef.current;

    if (menu === null) {
      return;
    }
    const buttons = [
      ...menu.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]'),
    ];

    if (buttons.length === 0) {
      return;
    }
    event.preventDefault();

    const currentIndex = buttons.findIndex(
      button => button === document.activeElement,
    );
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex =
      currentIndex < 0
        ? 0
        : (currentIndex + delta + buttons.length) % buttons.length;

    buttons[nextIndex]?.focus();
  };
  const menuStyle: CSSProperties =
    position === null
      ? { top: 0, left: 0, visibility: 'hidden' }
      : { top: position.top, left: position.left };

  return (
    <div className="dsh-danmu-select" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className="dsh-danmu-select-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${eventKey} ${t('positionLabel')}`}
        onClick={() => {
          setOpen(!open);
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span className="dsh-danmu-select-trigger-label">
          {t(POSITION_LABEL_KEYS[value])}
        </span>
        <span
          className={
            open
              ? 'dsh-danmu-select-chevron dsh-danmu-select-chevron-open'
              : 'dsh-danmu-select-chevron'
          }
          aria-hidden="true"
        >
          <ChevronDownIcon />
        </span>
      </button>
      {open ? (
        <div
          ref={menuRef}
          className="dsh-danmu-menu"
          role="menu"
          style={menuStyle}
          onKeyDown={onMenuKeyDown}
        >
          {DANMU_POSITIONS.map(option => {
            const selected = option === value;

            return (
              <button
                key={option}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                className="dsh-danmu-menu-item"
                onClick={() => {
                  choose(option);
                }}
              >
                <span className="dsh-danmu-menu-item-label">
                  {t(POSITION_LABEL_KEYS[option])}
                </span>
                {selected ? <CheckIcon /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

interface EventRowProps {
  readonly event: DanmuEventDefinition;
  readonly setting: EventSetting;
  readonly store: EventSettingsStore;
  readonly t: Translate;
}

/** 一个事件：主行事件名、触发条件、switch，位置单独一行。 */
function EventRow({ event, setting, store, t }: EventRowProps): ReactElement {
  const interactive = event.status === 'enabled';
  const enabled = setting.enabled;

  return (
    <div className="dsh-danmu-event-row" data-event={event.key}>
      <div className="dsh-danmu-event-main">
        <div className="dsh-danmu-event-copy">
          <div className="dsh-danmu-event-title">
            <code>{event.key}</code>
            {interactive ? null : (
              <span className="dsh-danmu-event-tag">
                {t(
                  event.status === 'processed'
                    ? 'statusProcessed'
                    : 'statusPending',
                )}
              </span>
            )}
          </div>
          <p className="dsh-danmu-event-condition">{t(event.key)}</p>
        </div>
        <button
          type="button"
          role="switch"
          className="dsh-danmu-switch"
          aria-checked={enabled}
          aria-label={`${event.key} ${t('sendSwitch')}`}
          title={
            interactive
              ? undefined
              : t(
                  event.status === 'processed'
                    ? 'statusProcessed'
                    : 'statusPending',
                )
          }
          disabled={!interactive}
          onClick={() => store.update(event.key, { enabled: !enabled })}
        >
          <span className="dsh-danmu-switch-thumb" />
        </button>
      </div>
      {interactive && enabled ? (
        <div className="dsh-danmu-event-field">
          <div className="dsh-danmu-event-field-copy">
            <div className="dsh-danmu-event-field-label">
              {t('positionLabel')}
            </div>
            <div className="dsh-danmu-event-field-hint">
              {t('positionHint')}
            </div>
          </div>
          <PositionMenu
            eventKey={event.key}
            value={setting.position}
            onChange={next => {
              store.update(event.key, { position: next });
            }}
            t={t}
          />
        </div>
      ) : null}
    </div>
  );
}

/** 读取一次 store 快照，按官方分组渲染全部事件。 */
function EventGroups({
  store,
  t,
}: {
  readonly store: EventSettingsStore;
  readonly t: Translate;
}): ReactElement {
  const settings = useEventSettings(store);

  return (
    <>
      {DANMU_EVENT_GROUPS.map(group => (
        <section className="dsh-danmu-event-group" key={group.id}>
          <h3 className="dsh-danmu-event-group-title">
            {t(group.labelKey)}
            <span className="dsh-danmu-event-group-count">
              {group.events.length}
            </span>
          </h3>
          {group.events.map(event => {
            const setting = settings[event.key];

            return setting === undefined ? null : (
              <EventRow
                key={event.key}
                event={event}
                setting={setting}
                store={store}
                t={t}
              />
            );
          })}
        </section>
      ))}
    </>
  );
}

/**
 * 宿主全局 Settings 弹窗里的事件弹幕页。
 * 当前只保存开关和位置，事件发送映射尚未接入。
 */
export function createSettingsSection(
  store: EventSettingsStore,
): (props: { readonly t: Translate }) => ReactElement {
  return function DanmuSettingsSection({
    t,
  }: {
    readonly t: Translate;
  }): ReactElement {
    return (
      <section className="dsh-danmu-events">
        <h2 className="dsh-danmu-events-title">{t('eventsTitle')}</h2>
        <p className="dsh-danmu-events-intro">{t('eventsIntro')}</p>
        <p className="dsh-danmu-events-note">{t('eventsNote')}</p>
        <EventGroups store={store} t={t} />
      </section>
    );
  };
}

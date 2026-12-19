import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { db } from '../db/db';
import {
  getNotificationStatus,
  requestOsNotificationPermission,
  sendOsNotification,
  type NotificationStatus,
} from '../utils/notificationUtils';
import {
  getWebPushState,
  subscribeToWebPush,
  type WebPushState,
} from '../utils/pushUtils';
import { CONSOLE_THEMES, type ConsoleThemeId } from '../utils/themeUtils';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  isImmersive: boolean;
  onToggleImmersive: () => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
  consoleTheme: ConsoleThemeId;
  onSelectTheme: (theme: ConsoleThemeId) => void;
}

/**
 * 8-Bit Pixel Gear SVG Icon for the header Settings button.
 */
export function PixelGearIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 11 11"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="w-3.5 h-3.5 fill-current"
    >
      {/* Gear teeth */}
      <rect x="4" y="0" width="3" height="2" />
      <rect x="4" y="9" width="3" height="2" />
      <rect x="0" y="4" width="2" height="3" />
      <rect x="9" y="4" width="2" height="3" />
      <rect x="1" y="1" width="2" height="2" />
      <rect x="8" y="1" width="2" height="2" />
      <rect x="1" y="8" width="2" height="2" />
      <rect x="8" y="8" width="2" height="2" />
      {/* Outer ring */}
      <rect x="2" y="2" width="7" height="2" />
      <rect x="2" y="7" width="7" height="2" />
      <rect x="2" y="4" width="2" height="3" />
      <rect x="7" y="4" width="2" height="3" />
    </svg>
  );
}

export default function SettingsModal({
  isOpen,
  onClose,
  isImmersive,
  onToggleImmersive,
  snowEnabled,
  onToggleSnow,
  consoleTheme,
  onSelectTheme,
}: SettingsModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [notifStatus, setNotifStatus] = useState<NotificationStatus>(() =>
    getNotificationStatus(),
  );
  const [notifFeedback, setNotifFeedback] = useState<string | null>(null);
  const [pushState, setPushState] = useState<WebPushState>('ready');
  const [pushBusy, setPushBusy] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setNotifStatus(getNotificationStatus());
    setNotifFeedback(null);
    void getWebPushState().then(setPushState);
  }, [isOpen]);

  if (!isOpen) return null;

  async function handleAlertsClick() {
    setNotifFeedback(null);
    if (notifStatus === 'default') {
      const next = await requestOsNotificationPermission();
      setNotifStatus(next);
      if (next === 'granted') {
        await sendOsNotification('PicoTask // Alerts Enabled', {
          body: 'OS notifications are now active for timers and overdue tasks.',
          tag: 'pico-alerts-enabled',
          vibrate: [120, 60, 120],
        });
        setNotifFeedback('Alerts enabled! Sent a welcome notification.');
      } else if (next === 'denied') {
        setNotifFeedback('Blocked in browser settings.');
      }
    } else if (notifStatus === 'granted') {
      const ok = await sendOsNotification('PicoTask // Test Alert', {
        body: 'Your notifications are working! Click to return to PicoTask.',
        tag: `pico-test-${Date.now()}`,
        vibrate: [120, 60, 120],
      });
      setNotifFeedback(
        ok
          ? 'Test alert sent! Check your system banner.'
          : 'Could not send alert. Check OS notification settings.',
      );
    }
  }

  async function handleEnableBackgroundPush() {
    setPushBusy(true);
    setNotifFeedback(null);
    try {
      let permission = notifStatus;
      if (permission === 'default') {
        permission = await requestOsNotificationPermission();
        setNotifStatus(permission);
      }
      if (permission !== 'granted') {
        setNotifFeedback('Allow OS notifications first to enable background push.');
        return;
      }
      const res = await subscribeToWebPush();
      setNotifFeedback(res.message);
      const nextState = await getWebPushState();
      setPushState(nextState);
    } finally {
      setPushBusy(false);
    }
  }

  async function handleResetAccount() {
    try {
      await db.tasks.clear();
      await db.schedules.clear();
      await db.sessions.clear();
      await db.transactions.clear();
      localStorage.clear();
      window.location.reload();
    } catch {
      localStorage.clear();
      window.location.reload();
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="App Settings"
      className="fixed inset-0 z-[9999] bg-pico-navy/80 p-3 flex items-center justify-center overflow-hidden touch-none"
    >
      <div className="w-full max-w-sm max-h-[90dvh] overflow-y-auto pixel-card-peach p-4 space-y-3.5 border-4 border-pico-navy">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b-2 border-pico-navy pb-2">
          <div className="flex items-center gap-2 text-pico-navy">
            <PixelGearIcon />
            <h2 className="font-heading text-[10px] sm:text-xs uppercase">
              Settings
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmReset(false);
              onClose();
            }}
            className="pixel-btn px-2.5 py-0.5 bg-pico-red text-pico-cream font-heading text-[9px] uppercase"
          >
            X
          </button>
        </div>

        {/* 0. 8-Bit Console Theme Picker (6 Palettes) */}
        <div className="bg-pico-cream border-2 border-pico-navy p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-heading text-[9px] uppercase text-pico-navy">
              Console Theme
            </span>
            <span className="font-heading text-[7px] uppercase text-pico-gray">
              6 Palettes
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {CONSOLE_THEMES.map((t) => {
              const active = consoleTheme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTheme(t.id)}
                  className={`pixel-btn px-1.5 py-1.5 flex items-center justify-center gap-1 font-heading text-[7px] uppercase ${
                    active
                      ? 'bg-pico-navy text-pico-cream'
                      : 'bg-pico-peach text-pico-navy'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 border border-pico-navy shrink-0 flex overflow-hidden"
                    aria-hidden="true"
                  >
                    <span
                      className="w-1/2 h-full block"
                      style={{ backgroundColor: t.swatchBg }}
                    />
                    <span
                      className="w-1/2 h-full block"
                      style={{ backgroundColor: t.swatchPanel }}
                    />
                  </span>
                  <span className="truncate">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. Fullscreen Immersive Mode */}
        <div className="bg-pico-cream border-2 border-pico-navy p-3 flex items-center justify-between gap-2">
          <div>
            <span className="font-heading text-[9px] uppercase text-pico-navy block">
              Fullscreen App
            </span>
            <span className="text-xs text-pico-gray">
              Hide phone status &amp; back bars
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleImmersive}
            className={`pixel-btn min-h-9 px-3 py-1 font-heading text-[8px] uppercase ${
              isImmersive
                ? 'bg-pico-green text-pico-cream'
                : 'bg-pico-peach text-pico-navy'
            }`}
          >
            {isImmersive ? 'Full: ON' : 'Full: OFF'}
          </button>
        </div>

        {/* 1b. Falling Snow Effect */}
        <div className="bg-pico-cream border-2 border-pico-navy p-3 flex items-center justify-between gap-2">
          <div>
            <span className="font-heading text-[9px] uppercase text-pico-navy block">
              Falling Snow
            </span>
            <span className="text-xs text-pico-gray">
              8-bit winter snowfall overlay
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSnow}
            className={`pixel-btn min-h-9 px-3 py-1 font-heading text-[8px] uppercase ${
              snowEnabled
                ? 'bg-pico-blue text-pico-navy'
                : 'bg-pico-peach text-pico-navy'
            }`}
          >
            {snowEnabled ? 'Snow: ON' : 'Snow: OFF'}
          </button>
        </div>

        {/* 2. OS Notifications */}
        <div className="bg-pico-cream border-2 border-pico-navy p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-heading text-[9px] uppercase text-pico-navy block">
                OS Notifications
              </span>
              <span className="text-xs text-pico-gray">
                {notifStatus === 'granted'
                  ? 'Active (tap to test)'
                  : notifStatus === 'denied'
                    ? 'Blocked in browser settings'
                    : notifStatus === 'ios-needs-install'
                      ? 'Add to Home Screen on iOS first'
                      : notifStatus === 'unsupported'
                        ? 'Not supported in this browser'
                        : 'Deadline & timer alerts'}
              </span>
            </div>

            {(notifStatus === 'default' || notifStatus === 'granted') && (
              <button
                type="button"
                onClick={() => void handleAlertsClick()}
                className={`pixel-btn min-h-9 px-3 py-1 font-heading text-[8px] uppercase shrink-0 ${
                  notifStatus === 'granted'
                    ? 'bg-pico-green text-pico-cream'
                    : 'bg-pico-blue text-pico-navy'
                }`}
              >
                {notifStatus === 'granted' ? 'Test Alert' : 'Enable'}
              </button>
            )}
          </div>

          {/* Background Push (Closed-App Alerts) */}
          <div className="flex items-center justify-between gap-2 border-t border-pico-navy/20 pt-2">
            <div>
              <span className="font-heading text-[8px] uppercase text-pico-navy block">
                Background Push
              </span>
              <span className="text-xs text-pico-gray">
                {pushState === 'subscribed'
                  ? 'Active — alerts fire when closed'
                  : pushState === 'ready'
                    ? 'Fires 5 PM alerts even when closed'
                    : pushState === 'unconfigured'
                      ? 'Needs VAPID keys on deploy'
                      : 'Not supported in this browser'}
              </span>
            </div>

            {pushState === 'subscribed' ? (
              <span className="bg-pico-green text-pico-cream border-2 border-pico-navy px-2 py-1 font-heading text-[8px] uppercase shrink-0">
                Active
              </span>
            ) : pushState !== 'unsupported' ? (
              <button
                type="button"
                disabled={pushBusy}
                onClick={() => void handleEnableBackgroundPush()}
                className="pixel-btn min-h-9 px-2.5 py-1 bg-pico-peach text-pico-navy font-heading text-[8px] uppercase shrink-0 disabled:opacity-60"
              >
                {pushBusy ? 'Wait...' : 'Enable Push'}
              </button>
            ) : null}
          </div>

          {notifFeedback && (
            <p className="text-xs font-bold text-pico-navy border-t border-pico-navy/20 pt-1.5">
              &gt; {notifFeedback}
            </p>
          )}
        </div>

        {/* 3. Reset Account / Wipe All Data */}
        <div className="bg-pico-cream border-2 border-pico-navy p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-heading text-[9px] uppercase text-pico-red block">
                Reset Account &amp; Data
              </span>
              <span className="text-xs text-pico-gray">
                Clears tasks, streaks, cat &amp; cash log
              </span>
            </div>

            {!confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="pixel-btn min-h-9 px-3 py-1 bg-pico-red text-pico-cream font-heading text-[8px] uppercase shrink-0"
              >
                Reset
              </button>
            )}
          </div>

          {confirmReset && (
            <div className="pt-2 border-t border-pico-navy/30 space-y-2">
              <p className="text-xs font-bold text-pico-red">
                Are you sure? This will wipe all saved data and restart at the setup screen.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => void handleResetAccount()}
                  className="pixel-btn min-h-9 py-1.5 bg-pico-red text-pico-cream font-heading text-[8px] uppercase"
                >
                  Yes, Wipe All
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="pixel-btn min-h-9 py-1.5 bg-pico-peach text-pico-navy font-heading text-[8px] uppercase"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setConfirmReset(false);
            onClose();
          }}
          className="pixel-btn w-full min-h-10 py-2 bg-pico-cream text-pico-navy font-heading text-[9px] uppercase"
        >
          [Close Settings]
        </button>
      </div>
    </div>,
    document.body,
  );
}

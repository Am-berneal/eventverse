import { createContext, useContext, useEffect, useMemo } from "react";
import { MotionConfig } from "framer-motion";
import toast from "react-hot-toast";
import usePersistent from "../lib/usePersistent";
import { campuses, seedNotifications } from "../data/socialData";

// One small store for app-wide state that isn't auth or theme:
// campus, notifications, settings toggles, connected accounts and follows.
const AppStore = createContext(null);

const DEFAULT_SETTINGS = {
  eventReminders: true,
  clubDrops: true,
  friendsGoing: true,
  ticketUpdates: true,
  emailDigest: false,
  quietHours: true,
  reduceMotion: false,
  showInGoing: true,
  visibility: "campus", // "public" | "campus"
};
const DEFAULT_CONNECTED = { google: true, spotify: false, instagram: true, wallet: false };

export function AppStoreProvider({ children }) {
  const [campusId, setCampusId] = usePersistent("ev-campus-v2", "thapar") // v2: resets old saved Stanford default;
  const [notifications, setNotifications] = usePersistent("ev-notifications", seedNotifications);
  const [settings, setSettings] = usePersistent("ev-settings", DEFAULT_SETTINGS);
  const [connected, setConnected] = usePersistent("ev-connected", DEFAULT_CONNECTED);
  const [follows, setFollows] = usePersistent("ev-follows", []);
  const [muted, setMuted] = usePersistent("ev-muted-types", []);
  // Bookmarked event ids (newest first) — one list shared by every 🔖/♥ button
  const [saved, setSaved] = usePersistent("ev-saved", ["solar-rave", "midnight-hack", "blade-runner", "drone-derby"]);
  // Direct messages sent to clubs: { [clubId]: [{ id, topic, text, at, status }] }
  const [clubMessages, setClubMessages] = usePersistent("ev-club-messages", {});
  // Clubs the user asked to be notified about
  const [notifyClubs, setNotifyClubs] = usePersistent("ev-notify-clubs", []);
  // Passes claimed on this device (demo mode), newest first: [{ id, eventId, createdAt }]
  const [myTickets, setMyTickets] = usePersistent("ev-my-tickets", []);
  // Events published from Create Event, shown on the club dashboard
  const [myEvents, setMyEvents] = usePersistent("ev-my-events", []);

  const campus = campuses.find((c) => c.id === campusId) || campuses[0];

  // Reduce motion: tell framer-motion + CSS to calm down
  useEffect(() => {
    document.documentElement.dataset.motion = settings.reduceMotion ? "reduce" : "full";
  }, [settings.reduceMotion]);

  const value = useMemo(() => {
    const visible = notifications.filter((n) => !muted.includes(n.title));
    return {
      campus,
      setCampusId,

      notifications: visible,
      unreadCount: visible.filter((n) => n.unread).length,
      markRead: (id) => setNotifications((list) => list.map((n) => (n.id === id ? { ...n, unread: false } : n))),
      markAllRead: () => setNotifications((list) => list.map((n) => ({ ...n, unread: false }))),
      removeNotification: (id) => setNotifications((list) => list.filter((n) => n.id !== id)),
      muteNotification: (n) => setMuted((m) => [...m, n.title]),
      resetNotifications: () => { setNotifications(seedNotifications); setMuted([]); },

      settings,
      setSetting: (key, val) => setSettings((s) => ({ ...s, [key]: val })),
      connected,
      toggleConnected: (key) => setConnected((c) => ({ ...c, [key]: !c[key] })),

      addNotification: (n) => setNotifications((list) => [{ id: `n${Date.now()}`, at: Date.now(), unread: true, ...n }, ...list]),

      saved,
      isSaved: (id) => saved.includes(id),
      toggleSave: (id, title) => {
        const was = saved.includes(id);
        setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [id, ...s]));
        toast(was ? "Removed from saved" : `Saved 🔖${title ? ` ${title}` : ""}`, { id: "save" });
      },

      clubMessages,
      sendClubMessage: (clubId, msg) =>
        setClubMessages((all) => ({ ...all, [clubId]: [{ id: `m${Date.now()}`, at: Date.now(), status: "Sent", ...msg }, ...(all[clubId] || [])] })),

      notifyClubs,
      toggleNotifyClub: (clubId) => setNotifyClubs((l) => (l.includes(clubId) ? l.filter((x) => x !== clubId) : [...l, clubId])),

      myEvents,
      addEvent: (e) => setMyEvents((list) => [e, ...list]),

      myTickets,
      ticketFor: (eventId) => myTickets.find((t) => t.eventId === eventId),
      addTicket: (t) => setMyTickets((list) => [{ createdAt: Date.now(), ...t }, ...list.filter((x) => x.eventId !== t.eventId)]),

      follows,
      isFollowing: (id) => follows.includes(id),
      toggleFollow: (id) => setFollows((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
    };
  }, [campus, setCampusId, notifications, muted, settings, connected, follows, saved, clubMessages, notifyClubs, myTickets, setMyTickets, myEvents, setMyEvents, setNotifications, setMuted, setSettings, setConnected, setFollows, setSaved, setClubMessages, setNotifyClubs]);

  return (
    <AppStore.Provider value={value}>
      <MotionConfig reducedMotion={settings.reduceMotion ? "always" : "user"}>{children}</MotionConfig>
    </AppStore.Provider>
  );
}

export const useAppStore = () => useContext(AppStore);

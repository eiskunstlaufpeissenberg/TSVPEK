import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Calendar,
  Users,
  UserCheck,
  Settings,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  AlertTriangle,
  Sparkles,
  Copy,
  Printer,
  Clock,
  MapPin,
  Shield,
  Lock,
  Unlock,
  LogOut,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Car,
  Ticket,
  Cloud,
  CloudOff,
  Share2,
  Search,
  ChevronRight,
  Info
} from 'lucide-react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from './firebase';

const DOC_PATH = ['clubs', 'tsv-peissenberg-eiskunstlauf'];
const LOCAL_STORAGE_KEY = 'tsv_peissenberg_eiskunstlauf_backup_v1';

const WEEKDAYS = [
  { id: 1, label: 'Montag', short: 'Mo' },
  { id: 2, label: 'Dienstag', short: 'Di' },
  { id: 3, label: 'Mittwoch', short: 'Mi' },
  { id: 4, label: 'Donnerstag', short: 'Do' },
  { id: 5, label: 'Freitag', short: 'Fr' },
  { id: 6, label: 'Samstag', short: 'Sa' },
  { id: 0, label: 'Sonntag', short: 'So' },
];

const LOCATIONS = [
  { id: 'Schongau', label: 'Schongau', badge: 'bg-sky-100 text-sky-800 border-sky-200' },
  { id: 'Peiting', label: 'Peiting', badge: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  { id: 'Peißenberg', label: 'Peißenberg (in Planung)', badge: 'bg-amber-100 text-amber-800 border-amber-200' },
  { id: 'Füssen', label: 'Füssen', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { id: 'Pfronten', label: 'Pfronten', badge: 'bg-teal-100 text-teal-800 border-teal-200' },
];

const GROUP_COLORS = [
  { id: 'sky', label: 'Eisblau', bg: 'bg-sky-100', text: 'text-sky-800', border: 'border-sky-300', dot: 'bg-sky-500' },
  { id: 'emerald', label: 'Smaragd', bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-300', dot: 'bg-emerald-500' },
  { id: 'violet', label: 'Violett', bg: 'bg-violet-100', text: 'text-violet-800', border: 'border-violet-300', dot: 'bg-violet-500' },
  { id: 'amber', label: 'Bernstein', bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300', dot: 'bg-amber-500' },
  { id: 'rose', label: 'Rosé', bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-300', dot: 'bg-rose-500' },
  { id: 'indigo', label: 'Indigo', bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-300', dot: 'bg-indigo-500' },
];

const INITIAL_DATA = {
  settings: {
    clubName: 'TSV Peißenberg – Eiskunstlauf',
    trainerPin: '',
    adminPin: '',
  },
  slots: [
    {
      id: 'slot-di-14',
      type: 'club',
      scheduleType: 'weekly',
      dayOfWeek: 2,
      specificDate: '',
      startTime: '14:00',
      endTime: '15:00',
      location: 'Schongau',
      note: 'Vereinstraining Eisbahn 1',
      allowPatchBooking: true,
    },
    {
      id: 'slot-do-14',
      type: 'club',
      scheduleType: 'weekly',
      dayOfWeek: 4,
      specificDate: '',
      startTime: '14:00',
      endTime: '15:00',
      location: 'Peiting',
      note: 'Anfänger & Aufbau',
      allowPatchBooking: true,
    },
    {
      id: 'slot-do-15',
      type: 'club',
      scheduleType: 'weekly',
      dayOfWeek: 4,
      specificDate: '',
      startTime: '15:00',
      endTime: '16:00',
      location: 'Peiting',
      note: 'Fortgeschrittene & Kür',
      allowPatchBooking: true,
    },
    {
      id: 'slot-sa-1130',
      type: 'club',
      scheduleType: 'weekly',
      dayOfWeek: 6,
      specificDate: '',
      startTime: '11:30',
      endTime: '12:30',
      location: 'Schongau',
      note: 'Wochenend-Training',
      allowPatchBooking: true,
    },
    {
      id: 'slot-patch-fr',
      type: 'patch',
      scheduleType: 'weekly',
      dayOfWeek: 5,
      specificDate: '',
      startTime: '16:00',
      endTime: '17:00',
      location: 'Schongau',
      note: 'Zusatzpatch-Eis (nach Verfügbarkeit)',
      allowPatchBooking: true,
    },
    {
      id: 'slot-free-fuessen',
      type: 'free',
      scheduleType: 'weekly',
      dayOfWeek: 3,
      specificDate: '',
      startTime: '15:30',
      endTime: '16:30',
      location: 'Füssen',
      note: 'Freies Training (Selbstzahler, kein Trainer)',
      allowPatchBooking: false,
    },
    {
      id: 'slot-free-pfronten',
      type: 'free',
      scheduleType: 'weekly',
      dayOfWeek: 0,
      specificDate: '',
      startTime: '10:00',
      endTime: '11:00',
      location: 'Pfronten',
      note: 'Freies Training (Selbstzahler, kein Trainer)',
      allowPatchBooking: false,
    },
  ],
  groups: [
    {
      id: 'grp-anfaenger',
      name: 'Eissternchen (Anfänger)',
      color: 'sky',
      description: 'Erste Schritte, Vorwärts-/Rückwärtslaufen, Bremsen',
      maxSize: 10,
    },
    {
      id: 'grp-aufbau',
      name: 'Aufbaugruppe (Freiläufer)',
      color: 'emerald',
      description: 'Übersetzen, erste Sprünge (Dreiersprung, Salchow) & Pirouetten',
      maxSize: 8,
    },
    {
      id: 'grp-kuer',
      name: 'Kürklasse & Wettkampf',
      color: 'violet',
      description: 'Axel, Doppelsprünge, Kombinationspirouetten & Kürprogramme',
      maxSize: 8,
    },
  ],
  trainers: [
    {
      id: 'tr-1',
      name: 'Sabine M.',
      role: 'admin',
      qualification: 'C-Trainerin Leistungssport / Abteilungsleitung',
      preferredGroupIds: ['grp-kuer', 'grp-aufbau'],
    },
    {
      id: 'tr-2',
      name: 'Julia K.',
      role: 'trainer',
      qualification: 'Übungsleiterin Breitensport',
      preferredGroupIds: ['grp-anfaenger', 'grp-aufbau'],
    },
    {
      id: 'tr-3',
      name: 'Markus W.',
      role: 'trainer',
      qualification: 'Co-Trainer & Eistanz-Spezialist',
      preferredGroupIds: ['grp-aufbau', 'grp-kuer'],
    },
  ],
  skaters: [
    {
      id: 'sk-1',
      name: 'Lena Huber',
      groupId: 'grp-anfaenger',
      pin: '1111',
      assignedSlotIds: ['slot-di-14', 'slot-sa-1130'],
      patchSlotIds: [],
      freeSlotIds: ['slot-free-fuessen'],
      note: '',
    },
    {
      id: 'sk-2',
      name: 'Mia Schneider',
      groupId: 'grp-aufbau',
      pin: '2222',
      assignedSlotIds: ['slot-do-14', 'slot-sa-1130'],
      patchSlotIds: ['slot-patch-fr'],
      freeSlotIds: ['slot-free-fuessen'],
      note: 'Bereitet Freiläufer-Test vor',
    },
    {
      id: 'sk-3',
      name: 'Sophie Wagner',
      groupId: 'grp-kuer',
      pin: '3333',
      assignedSlotIds: ['slot-do-15', 'slot-sa-1130'],
      patchSlotIds: ['slot-di-14'],
      freeSlotIds: ['slot-free-pfronten'],
      note: '',
    },
    {
      id: 'sk-4',
      name: 'Emma Bauer',
      groupId: 'grp-anfaenger',
      pin: '4444',
      assignedSlotIds: ['slot-do-14'],
      patchSlotIds: [],
      freeSlotIds: [],
      note: '',
    },
  ],
  // availability[trainerId][slotId] = 'yes' | 'maybe' | 'no'
  availability: {
    'tr-1': { 'slot-di-14': 'yes', 'slot-do-14': 'maybe', 'slot-do-15': 'yes', 'slot-sa-1130': 'yes' },
    'tr-2': { 'slot-di-14': 'yes', 'slot-do-14': 'yes', 'slot-do-15': 'no', 'slot-sa-1130': 'yes' },
    'tr-3': { 'slot-di-14': 'no', 'slot-do-14': 'yes', 'slot-do-15': 'yes', 'slot-sa-1130': 'maybe' },
  },
  // plan[slotId] = [{ id, groupId, trainerId }]
  plan: {
    'slot-di-14': [{ id: 'asg-1', groupId: 'grp-anfaenger', trainerId: 'tr-2' }],
    'slot-do-14': [
      { id: 'asg-2', groupId: 'grp-anfaenger', trainerId: 'tr-2' },
      { id: 'asg-3', groupId: 'grp-aufbau', trainerId: 'tr-3' },
    ],
    'slot-do-15': [{ id: 'asg-4', groupId: 'grp-kuer', trainerId: 'tr-1' }],
    'slot-sa-1130': [
      { id: 'asg-5', groupId: 'grp-anfaenger', trainerId: 'tr-2' },
      { id: 'asg-6', groupId: 'grp-aufbau', trainerId: 'tr-1' },
      { id: 'asg-7', groupId: 'grp-kuer', trainerId: 'tr-1' },
    ],
  },
  // rsvps[`${dateStr}_${slotId}_${skaterId}`] = { status: 'yes' | 'no', reason: string, updatedAt: string }
  rsvps: {},
  // attendance[`${dateStr}_${slotId}_${skaterId}`] = boolean
  attendance: {},
};

function getGroupColor(colorId) {
  return GROUP_COLORS.find((c) => c.id === colorId) || GROUP_COLORS[0];
}

function getLocationBadge(locationName) {
  const found = LOCATIONS.find((l) => l.id === locationName);
  return found ? found.badge : 'bg-slate-100 text-slate-700 border-slate-200';
}

function getWeekdayLabel(dayOfWeek) {
  return WEEKDAYS.find((w) => w.id === Number(dayOfWeek))?.label || 'Tag';
}

function getWeekdayShort(dayOfWeek) {
  return WEEKDAYS.find((w) => w.id === Number(dayOfWeek))?.short || '';
}

function formatDateDE(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}.${m}.${y}`;
}

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getUpcomingOccurrences(slots, daysAhead = 21) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const occurrences = [];

  for (let offset = 0; offset < daysAhead; offset++) {
    const d = new Date(today);
    d.setDate(today.getDate() + offset);
    const iso = toISODate(d);
    const dow = d.getDay();

    slots.forEach((slot) => {
      if (slot.scheduleType === 'single') {
        if (slot.specificDate === iso) {
          occurrences.push({
            dateStr: iso,
            dateObj: d,
            slot,
            key: `${iso}_${slot.id}`,
          });
        }
      } else {
        if (Number(slot.dayOfWeek) === dow) {
          occurrences.push({
            dateStr: iso,
            dateObj: d,
            slot,
            key: `${iso}_${slot.id}`,
          });
        }
      }
    });
  }

  return occurrences.sort((a, b) => {
    if (a.dateStr !== b.dateStr) return a.dateStr.localeCompare(b.dateStr);
    return a.slot.startTime.localeCompare(b.slot.startTime);
  });
}

function sortSlots(slots) {
  const dayOrder = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 0: 7 };
  return [...slots].sort((a, b) => {
    if (a.scheduleType === 'single' && b.scheduleType !== 'single') return 1;
    if (a.scheduleType !== 'single' && b.scheduleType === 'single') return -1;
    if (a.scheduleType === 'single' && b.scheduleType === 'single') {
      if (a.specificDate !== b.specificDate) return (a.specificDate || '').localeCompare(b.specificDate || '');
      return a.startTime.localeCompare(b.startTime);
    }
    const da = dayOrder[Number(a.dayOfWeek)] || 8;
    const db = dayOrder[Number(b.dayOfWeek)] || 8;
    if (da !== db) return da - db;
    return a.startTime.localeCompare(b.startTime);
  });
}

export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) return { ...INITIAL_DATA, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    return INITIAL_DATA;
  });

  const [syncStatus, setSyncStatus] = useState('connecting'); // 'connecting' | 'connected' | 'error'
  const [syncErrorMsg, setSyncErrorMsg] = useState('');
  const isRemoteUpdate = useRef(false);
  const hasLoadedInitial = useRef(false);

  // URL-Parameter auslesen (?rolle=laeufer | ?rolle=trainer | ?rolle=admin)
  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const lockedRoleParam = urlParams.get('rolle'); // 'laeufer' | 'trainer' | 'admin' | null

  const initialRole = useMemo(() => {
    if (lockedRoleParam === 'laeufer') return 'skater';
    if (lockedRoleParam === 'trainer') return 'trainer';
    if (lockedRoleParam === 'admin') return 'admin';
    return 'admin';
  }, [lockedRoleParam]);

  const [role, setRole] = useState(initialRole);
  const [activeTab, setActiveTab] = useState(initialRole === 'skater' ? 'skater-portal' : 'plan');

  // PIN-Authentifizierung für Läufer & optional für Trainer/Admin
  const [loggedInSkaterId, setLoggedInSkaterId] = useState('');
  const [selectedSkaterLoginId, setSelectedSkaterLoginId] = useState('');
  const [skaterPinInput, setSkaterPinInput] = useState('');
  const [skaterLoginError, setSkaterLoginError] = useState('');

  const [unlockedStaffRoles, setUnlockedStaffRoles] = useState({ trainer: false, admin: false });
  const [staffPinInput, setStaffPinInput] = useState('');
  const [staffPinError, setStaffPinError] = useState('');

  // Feedback-Toast
  const [toast, setToast] = useState('');
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  // Firebase Echtzeit-Synchronisation
  useEffect(() => {
    const docRef = doc(db, ...DOC_PATH);
    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          isRemoteUpdate.current = true;
          const remoteData = snapshot.data();
          setData((prev) => ({
            ...INITIAL_DATA,
            ...prev,
            ...remoteData,
            settings: { ...INITIAL_DATA.settings, ...(remoteData.settings || {}) },
          }));
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(remoteData));
          } catch {
            // ignore
          }
          hasLoadedInitial.current = true;
          setSyncStatus('connected');
          setSyncErrorMsg('');
        } else {
          // Erstmalige Initialisierung der Datenbank
          setDoc(docRef, INITIAL_DATA)
            .then(() => {
              hasLoadedInitial.current = true;
              setSyncStatus('connected');
            })
            .catch((err) => {
              setSyncStatus('error');
              setSyncErrorMsg(err?.message || 'Firestore Schreibfehler');
            });
        }
      },
      (error) => {
        setSyncStatus('error');
        setSyncErrorMsg(error?.message || 'Verbindung unterbrochen');
      }
    );

    return () => unsubscribe();
  }, []);

  // Zentrale Speicherfunktion (schreibt in Firestore + localStorage)
  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      const docRef = doc(db, ...DOC_PATH);
      setDoc(docRef, next)
        .then(() => {
          setSyncStatus('connected');
          setSyncErrorMsg('');
        })
        .catch((err) => {
          setSyncStatus('error');
          setSyncErrorMsg(err?.message || 'Speichern in Cloud fehlgeschlagen');
        });
      return next;
    });
  };

  // Rollenwechsel im Vorschau-Modus
  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    setStaffPinInput('');
    setStaffPinError('');
    if (nextRole === 'skater') {
      setActiveTab('skater-portal');
    } else if (nextRole === 'trainer') {
      setActiveTab('vote');
    } else {
      setActiveTab('plan');
    }
  };

  // Läufer-PIN-Login
  const handleSkaterLogin = (e) => {
    e.preventDefault();
    const skater = data.skaters.find((s) => s.id === selectedSkaterLoginId);
    if (!skater) {
      setSkaterLoginError('Bitte wähle zuerst deinen Namen aus.');
      return;
    }
    if (String(skater.pin).trim() !== String(skaterPinInput).trim()) {
      setSkaterLoginError('Die eingegebene PIN stimmt nicht. Bitte prüfe deine 4-stellige PIN.');
      return;
    }
    setLoggedInSkaterId(skater.id);
    setSkaterPinInput('');
    setSkaterLoginError('');
    showToast(`Willkommen zurück, ${skater.name}!`);
  };

  // Staff-PIN-Prüfung (falls gesetzt)
  const requiredStaffPin =
    role === 'admin'
      ? data.settings?.adminPin
      : role === 'trainer'
      ? data.settings?.trainerPin
      : '';

  const isStaffLocked =
    (role === 'admin' || role === 'trainer') &&
    Boolean(requiredStaffPin) &&
    !unlockedStaffRoles[role];

  const handleStaffUnlock = (e) => {
    e.preventDefault();
    if (String(staffPinInput).trim() === String(requiredStaffPin).trim()) {
      setUnlockedStaffRoles((prev) => ({ ...prev, [role]: true }));
      setStaffPinInput('');
      setStaffPinError('');
      showToast('Zugang freigeschaltet');
    } else {
      setStaffPinError('Falsche PIN. Bitte versuche es erneut.');
    }
  };

  const sortedSlots = useMemo(() => sortSlots(data.slots), [data.slots]);
  const upcomingOccurrences = useMemo(() => getUpcomingOccurrences(sortedSlots, 21), [sortedSlots]);

  // Helfer: Prüft, wie ein Läufer einem Slot zugeordnet ist ('assigned' | 'patch' | 'free' | null)
  const getSkaterSlotRelation = (skater, slotId) => {
    if (!skater) return null;
    if ((skater.assignedSlotIds || []).includes(slotId)) return 'assigned';
    if ((skater.patchSlotIds || []).includes(slotId)) return 'patch';
    if ((skater.freeSlotIds || []).includes(slotId)) return 'free';
    return null;
  };

  // Helfer: Alle aktiven Läufer für einen Slot (Stamm + Zusatzpatch + Freies Training)
  const getSkatersForSlot = (slotId) => {
    return data.skaters
      .map((sk) => ({
        skater: sk,
        relation: getSkaterSlotRelation(sk, slotId),
      }))
      .filter((item) => item.relation !== null);
  };

  // Automatischer Trainingsplan-Generator (nur für Vereinstraining 'club')
  const generateSmartPlan = () => {
    const nextPlan = { ...data.plan };
    const trainerLoad = {};
    data.trainers.forEach((t) => {
      trainerLoad[t.id] = 0;
    });

    const clubSlots = sortedSlots.filter((s) => s.type === 'club');

    clubSlots.forEach((slot) => {
      const enrolled = getSkatersForSlot(slot.id);
      const groupIdsPresent = [...new Set(enrolled.map((e) => e.skater.groupId))];

      if (groupIdsPresent.length === 0) {
        nextPlan[slot.id] = [];
        return;
      }

      // Verfügbare Trainer sortieren: zuerst 'yes', dann 'maybe', und nach geringster Auslastung
      const availableTrainers = data.trainers
        .map((tr) => ({
          trainer: tr,
          status: data.availability?.[tr.id]?.[slot.id] || 'unknown',
        }))
        .filter((x) => x.status === 'yes' || x.status === 'maybe');

      const assignments = [];
      const usedTrainerIds = new Set();

      groupIdsPresent.forEach((groupId) => {
        // Besten Trainer für diese Gruppe wählen
        const candidates = [...availableTrainers].sort((a, b) => {
          // 1. Noch nicht in diesem Slot verplant bevorzugen
          const aUsed = usedTrainerIds.has(a.trainer.id) ? 1 : 0;
          const bUsed = usedTrainerIds.has(b.trainer.id) ? 1 : 0;
          if (aUsed !== bUsed) return aUsed - bUsed;

          // 2. 'yes' vor 'maybe'
          const aStatusScore = a.status === 'yes' ? 0 : 1;
          const bStatusScore = b.status === 'yes' ? 0 : 1;
          if (aStatusScore !== bStatusScore) return aStatusScore - bStatusScore;

          // 3. Bevorzugte Leistungsgruppe
          const aPref = (a.trainer.preferredGroupIds || []).includes(groupId) ? 0 : 1;
          const bPref = (b.trainer.preferredGroupIds || []).includes(groupId) ? 0 : 1;
          if (aPref !== bPref) return aPref - bPref;

          // 4. Faire Verteilung über die Woche
          return (trainerLoad[a.trainer.id] || 0) - (trainerLoad[b.trainer.id] || 0);
        });

        const chosen = candidates[0]?.trainer || null;
        if (chosen) {
          usedTrainerIds.add(chosen.id);
          trainerLoad[chosen.id] = (trainerLoad[chosen.id] || 0) + 1;
        }

        assignments.push({
          id: `asg-${slot.id}-${groupId}-${Math.random().toString(36).slice(2, 6)}`,
          groupId,
          trainerId: chosen ? chosen.id : '',
        });
      });

      nextPlan[slot.id] = assignments;
    });

    updateData((prev) => ({ ...prev, plan: nextPlan }));
    showToast('Trainingsplan automatisch aktualisiert!');
  };

  // WhatsApp-Export des Wochenplans
  const copyPlanToWhatsApp = () => {
    const lines = [`*${data.settings.clubName} – Trainingsplan*`, ''];
    sortedSlots.forEach((slot) => {
      const dayTitle =
        slot.scheduleType === 'single'
          ? `Einzeltermin ${formatDateDE(slot.specificDate)}`
          : getWeekdayLabel(slot.dayOfWeek);
      const typeTag =
        slot.type === 'free'
          ? ' [Freies Training – Kein Trainer]'
          : slot.type === 'patch'
          ? ' [Zusatzpatch-Eis]'
          : '';

      lines.push(`*${dayTitle}, ${slot.startTime}–${slot.endTime} Uhr (${slot.location})*${typeTag}`);

      const enrolled = getSkatersForSlot(slot.id);
      const patchCount = enrolled.filter((e) => e.relation === 'patch').length;

      if (slot.type === 'free') {
        lines.push(`• Selbstzahler / Freies Eis (${enrolled.length} Läufer angemeldet)`);
      } else {
        const slotAssignments = data.plan?.[slot.id] || [];
        if (slotAssignments.length === 0) {
          lines.push(`• Noch keine Gruppeneinteilung (${enrolled.length} Läufer)`);
        } else {
          slotAssignments.forEach((asg) => {
            const grp = data.groups.find((g) => g.id === asg.groupId);
            const tr = data.trainers.find((t) => t.id === asg.trainerId);
            const grpCount = enrolled.filter((e) => e.skater.groupId === asg.groupId).length;
            lines.push(
              `• ${grp?.name || 'Gruppe'} (${grpCount} Läufer): Trainer *${tr?.name || 'OFFEN!'}*`
            );
          });
        }
        if (patchCount > 0) {
          lines.push(`  ↳ davon ${patchCount}x Zusatzpatch gebucht`);
        }
      }
      lines.push('');
    });

    navigator.clipboard?.writeText(lines.join('\n'));
    showToast('Trainingsplan für WhatsApp kopiert!');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Toast Benachrichtigung */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium animate-fade-in no-print">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 no-print">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center font-bold shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-bold text-base sm:text-lg text-slate-900 leading-tight">
                  {data.settings.clubName}
                </h1>
                {syncStatus === 'connected' ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Cloud className="w-3 h-3" /> Live verbunden
                  </span>
                ) : syncStatus === 'error' ? (
                  <span
                    title={syncErrorMsg}
                    className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200"
                  >
                    <CloudOff className="w-3 h-3" /> Offline / Lokal
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    Verbinde...
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Schongau • Peiting • Peißenberg (Planung) • Füssen &amp; Pfronten
              </p>
            </div>
          </div>

          {/* Rollen-Umschalter (nur sichtbar, wenn kein fester ?rolle=... Link genutzt wird) */}
          {!lockedRoleParam ? (
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => handleRoleSwitch('admin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  role === 'admin'
                    ? 'bg-white text-sky-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Admin-Trainer
              </button>
              <button
                onClick={() => handleRoleSwitch('trainer')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  role === 'trainer'
                    ? 'bg-white text-sky-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Nur Trainer
              </button>
              <button
                onClick={() => handleRoleSwitch('skater')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  role === 'skater'
                    ? 'bg-white text-sky-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Läufer-Portal
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                {role === 'skater'
                  ? 'Läufer-Zugang'
                  : role === 'trainer'
                  ? 'Trainer-Zugang'
                  : 'Admin-Zugang'}
              </span>
              {role === 'skater' && loggedInSkaterId && (
                <button
                  onClick={() => setLoggedInSkaterId('')}
                  className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  <LogOut className="w-3.5 h-3.5" /> Abmelden
                </button>
              )}
            </div>
          )}
        </div>

        {/* Navigation für Admin & Trainer (wenn entsperrt) */}
        {(role === 'admin' || role === 'trainer') && !isStaffLocked && (
          <div className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto border-t border-slate-100">
            <button
              onClick={() => setActiveTab('plan')}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                activeTab === 'plan'
                  ? 'border-sky-600 text-sky-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-4 h-4" /> Trainingsplan
            </button>
            <button
              onClick={() => setActiveTab('vote')}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                activeTab === 'vote'
                  ? 'border-sky-600 text-sky-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="w-4 h-4" /> Trainer-Abstimmung
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                activeTab === 'attendance'
                  ? 'border-sky-600 text-sky-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" /> Zu-/Absagen &amp; Eis-Check
            </button>
            {role === 'admin' && (
              <>
                <button
                  onClick={() => setActiveTab('skaters')}
                  className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                    activeTab === 'skaters'
                      ? 'border-sky-600 text-sky-700'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Users className="w-4 h-4" /> Läufer &amp; PINs
                </button>
                <button
                  onClick={() => setActiveTab('manage')}
                  className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                    activeTab === 'manage'
                      ? 'border-sky-600 text-sky-700'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Settings className="w-4 h-4" /> Zeiten, Gruppen &amp; Links
                </button>
              </>
            )}
          </div>
        )}
      </header>

      {/* Hauptbereich */}
      <main className="max-w-6xl mx-auto px-4 pt-6">
        {/* Firestore-Hinweis falls noch Testregeln oder Offline */}
        {syncStatus === 'error' && (
          <div className="mb-5 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-sm text-amber-900 no-print">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Hinweis zur Cloud-Datenbank (Firebase Firestore)</p>
              <p className="text-xs mt-1 text-amber-800">
                Aktuell werden Änderungen lokal auf diesem Gerät gespeichert ({syncErrorMsg}). Prüfe in deiner
                Firebase-Konsole unter <strong>Firestore Database → Regeln</strong>, ob Lese-/Schreibzugriff aktiviert ist.
              </p>
            </div>
          </div>
        )}

        {/* 1. LÄUFER-PORTAL (immer mit persönlicher 4-stelliger PIN) */}
        {role === 'skater' ? (
          !loggedInSkaterId ? (
            <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Persönlicher Läufer-Login</h2>
              <p className="text-sm text-slate-600 mt-1">
                Wähle deinen Namen und gib deine persönliche 4-stellige PIN ein, um deine Trainingszeiten einzusehen,
                zu-/abzusagen oder Zusatzpatches zu buchen.
              </p>

              <form onSubmit={handleSkaterLogin} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Läufer/in auswählen
                  </label>
                  <select
                    value={selectedSkaterLoginId}
                    onChange={(e) => {
                      setSelectedSkaterLoginId(e.target.value);
                      setSkaterLoginError('');
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  >
                    <option value="">-- Bitte Namen wählen --</option>
                    {[...data.skaters]
                      .sort((a, b) => a.name.localeCompare(b.name))
                      .map((sk) => (
                        <option key={sk.id} value={sk.id}>
                          {sk.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Persönliche 4-stellige PIN
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="z. B. 1111"
                    value={skaterPinInput}
                    onChange={(e) => {
                      setSkaterPinInput(e.target.value);
                      setSkaterLoginError('');
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base tracking-widest font-mono focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  />
                </div>

                {skaterLoginError && (
                  <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                    {skaterLoginError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2.5 px-4 rounded-xl shadow-sm transition flex items-center justify-center gap-2"
                >
                  <Unlock className="w-4 h-4" /> Mein Training öffnen
                </button>
              </form>

              {!lockedRoleParam && (
                <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500">
                  <p className="font-semibold text-slate-700 mb-1">Test-PINs der Beispielläufer:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.skaters.slice(0, 4).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setSelectedSkaterLoginId(s.id);
                          setSkaterPinInput(s.pin);
                          setSkaterLoginError('');
                        }}
                        className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700"
                      >
                        {s.name.split(' ')[0]}: <span className="font-mono font-bold">{s.pin}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <SkaterPortalView
              data={data}
              updateData={updateData}
              skaterId={loggedInSkaterId}
              onLogout={() => setLoggedInSkaterId('')}
              sortedSlots={sortedSlots}
              upcomingOccurrences={upcomingOccurrences}
              showToast={showToast}
            />
          )
        ) : isStaffLocked ? (
          /* 2. OPTIONALER PIN-SCHUTZ FÜR TRAINER / ADMIN */
          <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-6">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {role === 'admin' ? 'Admin-Bereich geschützt' : 'Trainer-Bereich geschützt'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Bitte gib die hinterlegte {role === 'admin' ? 'Admin-PIN' : 'Trainer-PIN'} ein.
            </p>
            <form onSubmit={handleStaffUnlock} className="mt-5 space-y-4">
              <input
                type="password"
                inputMode="numeric"
                placeholder="PIN eingeben"
                value={staffPinInput}
                onChange={(e) => {
                  setStaffPinInput(e.target.value);
                  setStaffPinError('');
                }}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base tracking-widest font-mono"
              />
              {staffPinError && <p className="text-xs text-rose-600 font-medium">{staffPinError}</p>}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl"
              >
                Freischalten
              </button>
            </form>
          </div>
        ) : (
          /* 3. TRAINER & ADMIN ANSICHTEN */
          <>
            {activeTab === 'plan' && (
              <TrainingPlanView
                data={data}
                updateData={updateData}
                isAdmin={role === 'admin'}
                sortedSlots={sortedSlots}
                upcomingOccurrences={upcomingOccurrences}
                getSkatersForSlot={getSkatersForSlot}
                generateSmartPlan={generateSmartPlan}
                copyPlanToWhatsApp={copyPlanToWhatsApp}
                showToast={showToast}
              />
            )}

            {activeTab === 'vote' && (
              <TrainerVotingView
                data={data}
                updateData={updateData}
                sortedSlots={sortedSlots}
                getSkatersForSlot={getSkatersForSlot}
                showToast={showToast}
              />
            )}

            {activeTab === 'attendance' && (
              <AttendanceView
                data={data}
                updateData={updateData}
                upcomingOccurrences={upcomingOccurrences}
                getSkatersForSlot={getSkatersForSlot}
              />
            )}

            {activeTab === 'skaters' && role === 'admin' && (
              <SkatersAdminView
                data={data}
                updateData={updateData}
                sortedSlots={sortedSlots}
                showToast={showToast}
              />
            )}

            {activeTab === 'manage' && role === 'admin' && (
              <ManageSettingsView
                data={data}
                updateData={updateData}
                sortedSlots={sortedSlots}
                showToast={showToast}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

/* ============================================================================
   LÄUFER-PORTAL (Persönliche Stammzeiten, Zusatzpatch-Buchung, Freies Training)
   ============================================================================ */
function SkaterPortalView({
  data,
  updateData,
  skaterId,
  onLogout,
  sortedSlots,
  upcomingOccurrences,
  showToast,
}) {
  const skater = data.skaters.find((s) => s.id === skaterId);
  const [reasonDrafts, setReasonDrafts] = useState({});

  if (!skater) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center">
        <p className="text-slate-700 font-medium">Läuferprofil nicht gefunden.</p>
        <button onClick={onLogout} className="mt-3 text-sm text-sky-600 font-semibold">
          Zurück zum Login
        </button>
      </div>
    );
  }

  const group = data.groups.find((g) => g.id === skater.groupId);
  const groupColor = getGroupColor(group?.color);

  const assignedIds = skater.assignedSlotIds || [];
  const patchIds = skater.patchSlotIds || [];
  const freeIds = skater.freeSlotIds || [];

  // Alle Slots, in denen der Läufer aktiv ist (Stamm + Zusatzpatch + Freies Training)
  const myActiveSlotIds = new Set([...assignedIds, ...patchIds, ...freeIds]);

  // Termine der nächsten 3 Wochen für diesen Läufer
  const myOccurrences = upcomingOccurrences.filter((occ) => myActiveSlotIds.has(occ.slot.id));

  // Buchbare Zusatzpatch-Slots (offene Patch-Slots oder Vereins-Slots mit allowPatchBooking, die noch nicht Stammzeit sind)
  const bookablePatchSlots = sortedSlots.filter(
    (s) =>
      (s.type === 'patch' || (s.type === 'club' && s.allowPatchBooking)) &&
      !assignedIds.includes(s.id)
  );

  // Zusätzliche Freie Trainings (Füssen & Pfronten etc.)
  const freeTrainingSlots = sortedSlots.filter((s) => s.type === 'free');

  const togglePatchSlot = (slotId) => {
    const exists = patchIds.includes(slotId);
    const nextPatchIds = exists
      ? patchIds.filter((id) => id !== slotId)
      : [...patchIds, slotId];

    updateData((prev) => ({
      ...prev,
      skaters: prev.skaters.map((s) =>
        s.id === skater.id ? { ...s, patchSlotIds: nextPatchIds } : s
      ),
    }));
    showToast(exists ? 'Zusatzpatch entfernt' : 'Zusatzpatch gebucht!');
  };

  const toggleFreeSlot = (slotId) => {
    const exists = freeIds.includes(slotId);
    const nextFreeIds = exists ? freeIds.filter((id) => id !== slotId) : [...freeIds, slotId];

    updateData((prev) => ({
      ...prev,
      skaters: prev.skaters.map((s) =>
        s.id === skater.id ? { ...s, freeSlotIds: nextFreeIds } : s
      ),
    }));
    showToast(exists ? 'Freies Training abgewählt' : 'Freies Training hinzugefügt');
  };

  const setRsvp = (occKey, status) => {
    const rsvpKey = `${occKey}_${skater.id}`;
    const reason = status === 'no' ? reasonDrafts[occKey] || '' : '';
    updateData((prev) => ({
      ...prev,
      rsvps: {
        ...(prev.rsvps || {}),
        [rsvpKey]: {
          status,
          reason,
          updatedAt: new Date().toISOString(),
        },
      },
    }));
    showToast(status === 'yes' ? 'Training zugesagt!' : 'Training abgesagt');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Profil-Kopf */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-xl font-bold text-slate-900">Hallo, {skater.name}!</h2>
            {group && (
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${groupColor.bg} ${groupColor.text} ${groupColor.border}`}
              >
                {group.name}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Deine Stammzeiten sind fest hinterlegt – hier kannst du Termine zu-/absagen sowie Zusatzpatches und
            Freies Training auswählen.
          </p>
        </div>
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
        >
          <LogOut className="w-3.5 h-3.5" /> Abmelden
        </button>
      </div>

      {/* Meine zugewiesenen Stammzeiten (nur Ansicht, vom Admin festgelegt) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Lock className="w-4 h-4 text-sky-600" /> Meine festen Vereins-Trainingszeiten
          </h3>
          <span className="text-[11px] font-medium text-slate-500">Vom Verein zugewiesen</span>
        </div>
        {assignedIds.length === 0 ? (
          <p className="text-sm text-slate-500">Dir sind aktuell noch keine festen Stammzeiten zugewiesen.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-2.5">
            {sortedSlots
              .filter((s) => assignedIds.includes(s.id))
              .map((slot) => (
                <div
                  key={slot.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-semibold text-sm text-slate-900">
                      {slot.scheduleType === 'single'
                        ? formatDateDE(slot.specificDate)
                        : getWeekdayLabel(slot.dayOfWeek)}{' '}
                      • {slot.startTime}–{slot.endTime} Uhr
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{slot.note || 'Vereinstraining'}</div>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border shrink-0 ${getLocationBadge(
                      slot.location
                    )}`}
                  >
                    {slot.location}
                  </span>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Termine der nächsten 3 Wochen – Zu- und Absagen */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-1">
          <Calendar className="w-4 h-4 text-sky-600" /> Termine der nächsten 3 Wochen (Zu- &amp; Absagen)
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Bitte gib frühzeitig Bescheid, falls du an einem Termin nicht teilnehmen kannst.
        </p>

        {myOccurrences.length === 0 ? (
          <p className="text-sm text-slate-500 py-4 text-center">
            Keine anstehenden Termine in den nächsten 3 Wochen.
          </p>
        ) : (
          <div className="space-y-3">
            {myOccurrences.map((occ) => {
              const isPatch = patchIds.includes(occ.slot.id) && !assignedIds.includes(occ.slot.id);
              const isFree = occ.slot.type === 'free';
              const rsvpKey = `${occ.key}_${skater.id}`;
              const currentRsvp = data.rsvps?.[rsvpKey];

              // Fahrgemeinschafts-Check bei Freiem Training
              const otherFreeSkaters = isFree
                ? data.skaters.filter(
                    (other) =>
                      other.id !== skater.id &&
                      (other.freeSlotIds || []).includes(occ.slot.id) &&
                      data.rsvps?.[`${occ.key}_${other.id}`]?.status !== 'no'
                  )
                : [];

              return (
                <div
                  key={occ.key}
                  className={`p-4 rounded-xl border transition ${
                    currentRsvp?.status === 'no'
                      ? 'bg-rose-50/50 border-rose-200'
                      : currentRsvp?.status === 'yes'
                      ? 'bg-emerald-50/40 border-emerald-200'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-slate-900">
                          {getWeekdayShort(occ.dateObj.getDay())}, {formatDateDE(occ.dateStr)}
                        </span>
                        <span className="text-sm font-semibold text-slate-700">
                          {occ.slot.startTime}–{occ.slot.endTime} Uhr
                        </span>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${getLocationBadge(
                            occ.slot.location
                          )}`}
                        >
                          {occ.slot.location}
                        </span>
                        {isPatch && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 border border-violet-300">
                            <Ticket className="w-3 h-3" /> Zusatzpatch
                          </span>
                        )}
                        {isFree && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                            Freies Training • Kein Trainer
                          </span>
                        )}
                      </div>
                      {occ.slot.note && <p className="text-xs text-slate-500 mt-1">{occ.slot.note}</p>}
                      {isFree && otherFreeSkaters.length > 0 && (
                        <p className="text-xs text-emerald-700 mt-1.5 flex items-center gap-1 font-medium">
                          <Car className="w-3.5 h-3.5" /> Auch dabei (Fahrgemeinschaft):{' '}
                          {otherFreeSkaters.map((s) => s.name).join(', ')}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setRsvp(occ.key, 'yes')}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          currentRsvp?.status === 'yes'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700'
                        }`}
                      >
                        <Check className="w-4 h-4" /> Zusage
                      </button>
                      <button
                        onClick={() => setRsvp(occ.key, 'no')}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                          currentRsvp?.status === 'no'
                            ? 'bg-rose-600 text-white shadow-sm'
                            : 'bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700'
                        }`}
                      >
                        <X className="w-4 h-4" /> Absage
                      </button>
                    </div>
                  </div>

                  {/* Optionaler Absagegrund */}
                  {currentRsvp?.status === 'no' && (
                    <div className="mt-3 pt-2.5 border-t border-rose-200/70 flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        placeholder="Optionaler Grund (z. B. krank, Schule, Urlaub)..."
                        value={
                          reasonDrafts[occ.key] !== undefined
                            ? reasonDrafts[occ.key]
                            : currentRsvp.reason || ''
                        }
                        onChange={(e) =>
                          setReasonDrafts((prev) => ({ ...prev, [occ.key]: e.target.value }))
                        }
                        className="flex-1 min-w-[200px] text-xs rounded-lg border border-rose-200 bg-white px-3 py-1.5"
                      />
                      <button
                        onClick={() => setRsvp(occ.key, 'no')}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800"
                      >
                        Grund speichern
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Zusatzpatch buchen */}
      <div className="bg-white rounded-2xl border border-violet-200 p-5 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Ticket className="w-4 h-4 text-violet-600" /> Zusatzpatch buchen
          </h3>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800">
            Wird als Zusatzpatch markiert
          </span>
        </div>
        <p className="text-xs text-slate-600 mb-4">
          Hier kannst du zusätzliche Eiszeiten über Patch dazubuchen. Gebuchte Zeiten erscheinen sofort in deinem
          Kalender und sind für Trainer als <strong>Zusatzpatch</strong> gekennzeichnet.
        </p>

        {bookablePatchSlots.length === 0 ? (
          <p className="text-sm text-slate-500">Aktuell sind keine weiteren Patch-Zeiten freigegeben.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {bookablePatchSlots.map((slot) => {
              const isBooked = patchIds.includes(slot.id);
              return (
                <div
                  key={slot.id}
                  className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                    isBooked ? 'bg-violet-50/70 border-violet-300' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-sm text-slate-900">
                        {slot.scheduleType === 'single'
                          ? formatDateDE(slot.specificDate)
                          : getWeekdayLabel(slot.dayOfWeek)}
                      </span>
                      <span className="text-xs font-semibold text-slate-700">
                        {slot.startTime}–{slot.endTime}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${getLocationBadge(
                          slot.location
                        )}`}
                      >
                        {slot.location}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {slot.note || (slot.type === 'patch' ? 'Offenes Patch-Eis' : 'Vereins-Eiszeit')}
                    </p>
                  </div>
                  <button
                    onClick={() => togglePatchSlot(slot.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                      isBooked
                        ? 'bg-violet-600 text-white hover:bg-violet-700'
                        : 'bg-white border border-violet-300 text-violet-700 hover:bg-violet-50'
                    }`}
                  >
                    {isBooked ? 'Gebucht ✓' : '+ Buchen'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Freies Training (Füssen & Pfronten etc.) zusätzlich auswählbar */}
      <div className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" /> Freies Training (Füssen, Pfronten &amp; weitere)
          </h3>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            Selbstzahler • Kein Trainer
          </span>
        </div>
        <p className="text-xs text-slate-600 mb-4">
          Zusätzliche freie Eiszeiten außerhalb des Vereinsbetriebs (nicht vom Verein bezahlt, ohne Trainer). Wähle
          aus, welche Termine für dich infrage kommen, um Fahrgemeinschaften zu sehen.
        </p>

        {freeTrainingSlots.length === 0 ? (
          <p className="text-sm text-slate-500">Aktuell keine freien Trainingszeiten eingetragen.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {freeTrainingSlots.map((slot) => {
              const isSelected = freeIds.includes(slot.id);
              return (
                <div
                  key={slot.id}
                  className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                    isSelected ? 'bg-emerald-50/70 border-emerald-300' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-sm text-slate-900">
                        {slot.scheduleType === 'single'
                          ? `Einzeltermin ${formatDateDE(slot.specificDate)}`
                          : getWeekdayLabel(slot.dayOfWeek)}
                      </span>
                      <span className="text-xs font-semibold text-slate-700">
                        {slot.startTime}–{slot.endTime}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${getLocationBadge(
                          slot.location
                        )}`}
                      >
                        {slot.location}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{slot.note}</p>
                  </div>
                  <button
                    onClick={() => toggleFreeSlot(slot.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition ${
                      isSelected
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-white border border-emerald-300 text-emerald-700 hover:bg-emerald-50'
                    }`}
                  >
                    {isSelected ? 'Ausgewählt ✓' : '+ Auswählen'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   TRAININGSPLAN (Admin: Generieren, Zuweisen, Export | Trainer: Lesen & Export)
   ============================================================================ */
function TrainingPlanView({
  data,
  updateData,
  isAdmin,
  sortedSlots,
  getSkatersForSlot,
  generateSmartPlan,
  copyPlanToWhatsApp,
}) {
  const [selectedGroupToAdd, setSelectedGroupToAdd] = useState({});

  const addAssignment = (slotId) => {
    const groupId = selectedGroupToAdd[slotId] || data.groups[0]?.id;
    if (!groupId) return;
    const newAsg = {
      id: `asg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      groupId,
      trainerId: '',
    };
    updateData((prev) => ({
      ...prev,
      plan: {
        ...(prev.plan || {}),
        [slotId]: [...(prev.plan?.[slotId] || []), newAsg],
      },
    }));
  };

  const updateAssignment = (slotId, asgId, field, value) => {
    updateData((prev) => ({
      ...prev,
      plan: {
        ...(prev.plan || {}),
        [slotId]: (prev.plan?.[slotId] || []).map((a) =>
          a.id === asgId ? { ...a, [field]: value } : a
        ),
      },
    }));
  };

  const removeAssignment = (slotId, asgId) => {
    updateData((prev) => ({
      ...prev,
      plan: {
        ...(prev.plan || {}),
        [slotId]: (prev.plan?.[slotId] || []).filter((a) => a.id !== asgId),
      },
    }));
  };

  return (
    <div className="space-y-5">
      {/* Aktionsleiste */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Wochen-Trainingsplan</h2>
          <p className="text-xs text-slate-500">
            Übersicht aller Eiszeiten inkl. Leistungsgruppen, eingeteilten Trainern und Zusatzpatches
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 no-print">
          {isAdmin && (
            <button
              onClick={generateSmartPlan}
              className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl shadow-sm flex items-center gap-1.5 transition"
            >
              <Sparkles className="w-4 h-4" /> Plan automatisch erstellen
            </button>
          )}
          <button
            onClick={copyPlanToWhatsApp}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl shadow-sm flex items-center gap-1.5 transition"
          >
            <Copy className="w-4 h-4" /> Für WhatsApp kopieren
          </button>
          <button
            onClick={() => window.print()}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition"
          >
            <Printer className="w-4 h-4" /> Drucken / PDF
          </button>
        </div>
      </div>

      {/* Trainingszeiten-Karten */}
      <div className="grid md:grid-cols-2 gap-4">
        {sortedSlots.map((slot) => {
          const enrolled = getSkatersForSlot(slot.id);
          const patchEnrolled = enrolled.filter((e) => e.relation === 'patch');
          const assignments = data.plan?.[slot.id] || [];
          const isFree = slot.type === 'free';
          const isPatchOnly = slot.type === 'patch';

          // Warnung nur bei Vereinstraining wenn Gruppen oder Läufer da sind, aber Trainer fehlt
          const hasMissingTrainer =
            slot.type === 'club' &&
            ((enrolled.length > 0 && assignments.length === 0) ||
              assignments.some((a) => !a.trainerId));

          return (
            <div
              key={slot.id}
              className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between ${
                isFree
                  ? 'border-emerald-200'
                  : isPatchOnly
                  ? 'border-violet-200'
                  : hasMissingTrainer
                  ? 'border-amber-300'
                  : 'border-slate-200'
              }`}
            >
              <div>
                {/* Kopf der Slot-Karte */}
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-base text-slate-900">
                        {slot.scheduleType === 'single'
                          ? `Einzeltermin ${formatDateDE(slot.specificDate)}`
                          : getWeekdayLabel(slot.dayOfWeek)}
                      </span>
                      <span className="text-sm font-semibold text-slate-700">
                        {slot.startTime}–{slot.endTime} Uhr
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getLocationBadge(
                          slot.location
                        )}`}
                      >
                        {slot.location}
                      </span>
                      {isFree ? (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          Freies Training • Selbstzahler • Kein Trainer
                        </span>
                      ) : isPatchOnly ? (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800">
                          Zusatzpatch-Eiszeit
                        </span>
                      ) : (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          Vereinstraining
                        </span>
                      )}
                    </div>
                    {slot.note && <p className="text-xs text-slate-500 mt-1.5">{slot.note}</p>}
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">
                      <Users className="w-3.5 h-3.5 text-sky-600" /> {enrolled.length} Läufer
                    </span>
                    {patchEnrolled.length > 0 && (
                      <div className="mt-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800">
                          <Ticket className="w-3 h-3" /> {patchEnrolled.length}x Zusatzpatch
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Inhalt je nach Trainingsart */}
                {isFree ? (
                  <div className="py-4 text-xs text-slate-600 space-y-2">
                    <p className="font-medium text-emerald-800">
                      Kein Vereinstrainer erforderlich (Eigenständiges Training / Selbstzahler).
                    </p>
                    {enrolled.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {enrolled.map(({ skater }) => (
                          <span
                            key={skater.id}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-medium"
                          >
                            {skater.name}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-slate-400">Noch keine Läufer angemeldet.</p>
                    )}
                  </div>
                ) : (
                  <div className="py-3 space-y-2.5">
                    {hasMissingTrainer && (
                      <div className="text-xs bg-amber-50 border border-amber-200 text-amber-800 px-3 py-2 rounded-xl flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Für diese Eiszeit fehlt noch eine Trainer- oder Gruppenzuteilung.</span>
                      </div>
                    )}

                    {assignments.length === 0 ? (
                      <p className="text-xs text-slate-400 py-2">
                        Noch keine Leistungsgruppen eingeteilt.
                      </p>
                    ) : (
                      assignments.map((asg) => {
                        const grp = data.groups.find((g) => g.id === asg.groupId);
                        const gColor = getGroupColor(grp?.color);
                        const grpSkaters = enrolled.filter((e) => e.skater.groupId === asg.groupId);
                        const trainer = data.trainers.find((t) => t.id === asg.trainerId);

                        return (
                          <div
                            key={asg.id}
                            className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              {isAdmin ? (
                                <select
                                  value={asg.groupId}
                                  onChange={(e) =>
                                    updateAssignment(slot.id, asg.id, 'groupId', e.target.value)
                                  }
                                  className="text-xs font-bold rounded-lg border border-slate-300 bg-white px-2.5 py-1.5"
                                >
                                  {data.groups.map((g) => (
                                    <option key={g.id} value={g.id}>
                                      {g.name}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <span
                                  className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${gColor.bg} ${gColor.text} ${gColor.border}`}
                                >
                                  {grp?.name || 'Gruppe'}
                                </span>
                              )}

                              <div className="flex items-center gap-1.5">
                                {isAdmin ? (
                                  <>
                                    <select
                                      value={asg.trainerId}
                                      onChange={(e) =>
                                        updateAssignment(slot.id, asg.id, 'trainerId', e.target.value)
                                      }
                                      className={`text-xs font-semibold rounded-lg border px-2.5 py-1.5 ${
                                        !asg.trainerId
                                          ? 'border-amber-400 bg-amber-50 text-amber-900'
                                          : 'border-slate-300 bg-white text-slate-800'
                                      }`}
                                    >
                                      <option value="">-- Trainer wählen --</option>
                                      {data.trainers.map((tr) => {
                                        const st = data.availability?.[tr.id]?.[slot.id];
                                        const tag =
                                          st === 'yes' ? '✓' : st === 'maybe' ? '?' : st === 'no' ? '✗' : '';
                                        return (
                                          <option key={tr.id} value={tr.id}>
                                            {tr.name} {tag ? `(${tag})` : ''}
                                          </option>
                                        );
                                      })}
                                    </select>
                                    <button
                                      onClick={() => removeAssignment(slot.id, asg.id)}
                                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg no-print"
                                      title="Entfernen"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </>
                                ) : (
                                  <span className="text-xs font-bold text-slate-800">
                                    Trainer: {trainer?.name || 'Offen'}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Läufer in dieser Gruppe (inkl. Zusatzpatch-Markierung) */}
                            {grpSkaters.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {grpSkaters.map(({ skater, relation }) => (
                                  <span
                                    key={skater.id}
                                    className={`text-[11px] px-2 py-0.5 rounded-md border font-medium ${
                                      relation === 'patch'
                                        ? 'bg-violet-100 text-violet-900 border-violet-300'
                                        : 'bg-white text-slate-700 border-slate-200'
                                    }`}
                                  >
                                    {skater.name}
                                    {relation === 'patch' && ' (Zusatzpatch)'}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>

              {/* Admin: Weitere Gruppe hinzufügen */}
              {isAdmin && !isFree && (
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 no-print">
                  <select
                    value={selectedGroupToAdd[slot.id] || data.groups[0]?.id || ''}
                    onChange={(e) =>
                      setSelectedGroupToAdd((prev) => ({ ...prev, [slot.id]: e.target.value }))
                    }
                    className="flex-1 text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-1.5"
                  >
                    {data.groups.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => addAssignment(slot.id)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Gruppe
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   TRAINER-ABSTIMMUNG (Verfügbarkeit für Vereinstrainings & Gesamt-Matrix)
   ============================================================================ */
function TrainerVotingView({ data, updateData, sortedSlots, getSkatersForSlot, showToast }) {
  const [selectedTrainerId, setSelectedTrainerId] = useState(data.trainers[0]?.id || '');

  const clubAndPatchSlots = sortedSlots.filter((s) => s.type !== 'free');

  const setVote = (slotId, status) => {
    if (!selectedTrainerId) return;
    updateData((prev) => ({
      ...prev,
      availability: {
        ...(prev.availability || {}),
        [selectedTrainerId]: {
          ...(prev.availability?.[selectedTrainerId] || {}),
          [slotId]: status,
        },
      },
    }));
    showToast('Abstimmung gespeichert');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Trainer-Verfügbarkeit abstimmen</h2>
            <p className="text-xs text-slate-500">
              Wähle deinen Namen aus und gib pro Eiszeit an, ob du Zeit hast (Freies Training benötigt keinen Trainer).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-600">Ich bin:</label>
            <select
              value={selectedTrainerId}
              onChange={(e) => setSelectedTrainerId(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-900"
            >
              {data.trainers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.role === 'admin' ? 'Admin' : 'Trainer'})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {clubAndPatchSlots.map((slot) => {
            const currentVote = data.availability?.[selectedTrainerId]?.[slot.id] || '';
            const count = getSkatersForSlot(slot.id).length;

            return (
              <div
                key={slot.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm text-slate-900">
                      {slot.scheduleType === 'single'
                        ? formatDateDE(slot.specificDate)
                        : getWeekdayLabel(slot.dayOfWeek)}{' '}
                      • {slot.startTime}–{slot.endTime} Uhr
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${getLocationBadge(
                        slot.location
                      )}`}
                    >
                      {slot.location}
                    </span>
                    <span className="text-xs text-slate-500">({count} Läufer)</span>
                  </div>
                  {slot.note && <p className="text-xs text-slate-500 mt-0.5">{slot.note}</p>}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setVote(slot.id, 'yes')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition ${
                      currentVote === 'yes'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verfügbar
                  </button>
                  <button
                    onClick={() => setVote(slot.id, 'maybe')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition ${
                      currentVote === 'maybe'
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-amber-50'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" /> Wenn nötig
                  </button>
                  <button
                    onClick={() => setVote(slot.id, 'no')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition ${
                      currentVote === 'no'
                        ? 'bg-rose-600 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-rose-50'
                    }`}
                  >
                    <XCircle className="w-3.5 h-3.5" /> Keine Zeit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Gesamt-Matrix */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <h3 className="font-bold text-slate-900 mb-3">Gesamtübersicht aller Trainer-Rückmeldungen</h3>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-2.5 pr-4 font-semibold">Trainingszeit &amp; Ort</th>
              {data.trainers.map((tr) => (
                <th key={tr.id} className="py-2.5 px-3 font-semibold text-center">
                  {tr.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clubAndPatchSlots.map((slot) => (
              <tr key={slot.id}>
                <td className="py-2.5 pr-4 font-medium text-slate-800">
                  {slot.scheduleType === 'single'
                    ? formatDateDE(slot.specificDate)
                    : getWeekdayShort(slot.dayOfWeek)}{' '}
                  {slot.startTime}–{slot.endTime} ({slot.location})
                </td>
                {data.trainers.map((tr) => {
                  const st = data.availability?.[tr.id]?.[slot.id];
                  return (
                    <td key={tr.id} className="py-2.5 px-3 text-center">
                      {st === 'yes' && (
                        <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                          Verfügbar
                        </span>
                      )}
                      {st === 'maybe' && (
                        <span className="inline-block px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                          Wenn nötig
                        </span>
                      )}
                      {st === 'no' && (
                        <span className="inline-block px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold">
                          Keine Zeit
                        </span>
                      )}
                      {!st && <span className="text-slate-400">Offen</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
   ZU-/ABSAGEN & ANWESENHEITSCHECK AUF DEM EIS (Trainer & Admin)
   ============================================================================ */
function AttendanceView({ data, updateData, upcomingOccurrences, getSkatersForSlot }) {
  const [selectedOccKey, setSelectedOccKey] = useState(upcomingOccurrences[0]?.key || '');

  const currentOcc =
    upcomingOccurrences.find((o) => o.key === selectedOccKey) || upcomingOccurrences[0];

  if (!currentOcc) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center text-sm text-slate-500">
        Keine anstehenden Termine gefunden.
      </div>
    );
  }

  const enrolled = getSkatersForSlot(currentOcc.slot.id);

  const togglePresent = (skaterId) => {
    const attKey = `${currentOcc.key}_${skaterId}`;
    const current = Boolean(data.attendance?.[attKey]);
    updateData((prev) => ({
      ...prev,
      attendance: {
        ...(prev.attendance || {}),
        [attKey]: !current,
      },
    }));
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Zu-/Absagen &amp; Anwesenheit auf dem Eis</h2>
            <p className="text-xs text-slate-500">
              Wähle einen Termin der nächsten 3 Wochen, um Rückmeldungen zu sehen und Läufer abzuhaken.
            </p>
          </div>
          <select
            value={currentOcc.key}
            onChange={(e) => setSelectedOccKey(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-900"
          >
            {upcomingOccurrences.map((occ) => (
              <option key={occ.key} value={occ.key}>
                {getWeekdayShort(occ.dateObj.getDay())}, {formatDateDE(occ.dateStr)} •{' '}
                {occ.slot.startTime}–{occ.slot.endTime} ({occ.slot.location})
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 space-y-2.5">
          {enrolled.length === 0 ? (
            <p className="text-sm text-slate-500 py-4 text-center">
              Für diese Eiszeit sind keine Läufer eingetragen.
            </p>
          ) : (
            enrolled.map(({ skater, relation }) => {
              const rsvp = data.rsvps?.[`${currentOcc.key}_${skater.id}`];
              const isPresent = Boolean(data.attendance?.[`${currentOcc.key}_${skater.id}`]);
              const grp = data.groups.find((g) => g.id === skater.groupId);

              return (
                <div
                  key={skater.id}
                  className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                    rsvp?.status === 'no'
                      ? 'bg-rose-50/50 border-rose-200'
                      : isPresent
                      ? 'bg-emerald-50/50 border-emerald-200'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-slate-900">{skater.name}</span>
                      <span className="text-xs text-slate-500">• {grp?.name}</span>
                      {relation === 'patch' && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 border border-violet-300">
                          <Ticket className="w-3 h-3" /> Zusatzpatch
                        </span>
                      )}
                      {relation === 'free' && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          Freies Training
                        </span>
                      )}
                    </div>
                    {rsvp?.status === 'no' && rsvp.reason && (
                      <p className="text-xs text-rose-700 mt-1">Grund: {rsvp.reason}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {rsvp?.status === 'yes' && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                        Zugesagt
                      </span>
                    )}
                    {rsvp?.status === 'no' && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
                        Abgesagt
                      </span>
                    )}
                    {!rsvp && (
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                        Keine Rückmeldung
                      </span>
                    )}

                    <button
                      onClick={() => togglePresent(skater.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        isPresent
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {isPresent ? 'Auf dem Eis ✓' : 'Anwesend abhaken'}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   LÄUFER & PERSÖNLICHE PIN-VERWALTUNG (Nur Admin)
   ============================================================================ */
function SkatersAdminView({ data, updateData, sortedSlots, showToast }) {
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: '',
    groupId: data.groups[0]?.id || '',
    pin: String(Math.floor(1000 + Math.random() * 9000)),
    assignedSlotIds: [],
    patchSlotIds: [],
    freeSlotIds: [],
    note: '',
  };

  const [form, setForm] = useState(emptyForm);

  const clubSlots = sortedSlots.filter((s) => s.type === 'club');
  const patchEligibleSlots = sortedSlots.filter(
    (s) => s.type === 'patch' || (s.type === 'club' && s.allowPatchBooking)
  );
  const freeSlots = sortedSlots.filter((s) => s.type === 'free');

  const toggleArrayItem = (field, id) => {
    setForm((prev) => {
      const list = prev[field] || [];
      return {
        ...prev,
        [field]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
      };
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const cleanPin = String(form.pin || '').trim() || String(Math.floor(1000 + Math.random() * 9000));

    if (editingId) {
      updateData((prev) => ({
        ...prev,
        skaters: prev.skaters.map((s) =>
          s.id === editingId ? { ...s, ...form, pin: cleanPin } : s
        ),
      }));
      showToast('Läuferprofil aktualisiert');
      setEditingId(null);
    } else {
      const newSkater = {
        ...form,
        id: `sk-${Date.now()}`,
        pin: cleanPin,
      };
      updateData((prev) => ({
        ...prev,
        skaters: [...prev.skaters, newSkater],
      }));
      showToast('Neue/r Läufer/in angelegt');
    }
    setForm({
      ...emptyForm,
      pin: String(Math.floor(1000 + Math.random() * 9000)),
    });
  };

  const startEdit = (skater) => {
    setEditingId(skater.id);
    setForm({
      name: skater.name,
      groupId: skater.groupId,
      pin: skater.pin || '1234',
      assignedSlotIds: skater.assignedSlotIds || [],
      patchSlotIds: skater.patchSlotIds || [],
      freeSlotIds: skater.freeSlotIds || [],
      note: skater.note || '',
    });
  };

  const deleteSkater = (id) => {
    updateData((prev) => ({
      ...prev,
      skaters: prev.skaters.filter((s) => s.id !== id),
    }));
    if (editingId === id) setEditingId(null);
    showToast('Läufer entfernt');
  };

  const copyInviteForSkater = (skater) => {
    const baseUrl = `${window.location.origin}${window.location.pathname}?rolle=laeufer`;
    const msg = `Hallo ${skater.name}! Hier ist dein persönlicher Zugang zum Trainingsplaner des ${data.settings.clubName}:\nLink: ${baseUrl}\nDeine persönliche PIN: ${skater.pin}`;
    navigator.clipboard?.writeText(msg);
    showToast(`WhatsApp-Einladung für ${skater.name} kopiert!`);
  };

  const filteredSkaters = data.skaters
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      {/* Formular links */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm h-fit">
        <h2 className="text-base font-bold text-slate-900 mb-3">
          {editingId ? 'Läufer/in bearbeiten' : 'Neue/n Läufer/in anlegen'}
        </h2>
        <form onSubmit={handleSave} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Vor- und Nachname *</label>
            <input
              type="text"
              required
              placeholder="z. B. Hannah Meier"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Leistungsgruppe</label>
              <select
                value={form.groupId}
                onChange={(e) => setForm({ ...form, groupId: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {data.groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Persönliche PIN</label>
              <input
                type="text"
                maxLength={6}
                value={form.pin}
                onChange={(e) => setForm({ ...form, pin: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono font-bold"
              />
            </div>
          </div>

          {/* Feste Stammzeiten */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Zugewiesene Vereins-Stammzeiten
            </label>
            <div className="space-y-1.5 max-h-40 overflow-y-auto p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              {clubSlots.map((slot) => (
                <label key={slot.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={(form.assignedSlotIds || []).includes(slot.id)}
                    onChange={() => toggleArrayItem('assignedSlotIds', slot.id)}
                    className="rounded text-sky-600"
                  />
                  <span>
                    {slot.scheduleType === 'single'
                      ? formatDateDE(slot.specificDate)
                      : getWeekdayShort(slot.dayOfWeek)}{' '}
                    {slot.startTime}–{slot.endTime} ({slot.location})
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Gebuchte Zusatzpatches */}
          <div>
            <label className="block font-semibold text-violet-800 mb-1">
              Zusatzpatch-Buchungen
            </label>
            <div className="space-y-1.5 max-h-32 overflow-y-auto p-2.5 rounded-xl bg-violet-50/50 border border-violet-200">
              {patchEligibleSlots.map((slot) => (
                <label key={slot.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={(form.patchSlotIds || []).includes(slot.id)}
                    onChange={() => toggleArrayItem('patchSlotIds', slot.id)}
                    className="rounded text-violet-600"
                  />
                  <span>
                    {slot.scheduleType === 'single'
                      ? formatDateDE(slot.specificDate)
                      : getWeekdayShort(slot.dayOfWeek)}{' '}
                    {slot.startTime}–{slot.endTime} ({slot.location})
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Freies Training */}
          {freeSlots.length > 0 && (
            <div>
              <label className="block font-semibold text-emerald-800 mb-1">
                Freies Training (Selbstzahler)
              </label>
              <div className="space-y-1.5 p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-200">
                {freeSlots.map((slot) => (
                  <label key={slot.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(form.freeSlotIds || []).includes(slot.id)}
                      onChange={() => toggleArrayItem('freeSlotIds', slot.id)}
                      className="rounded text-emerald-600"
                    />
                    <span>
                      {slot.scheduleType === 'single'
                        ? formatDateDE(slot.specificDate)
                        : getWeekdayShort(slot.dayOfWeek)}{' '}
                      {slot.startTime}–{slot.endTime} ({slot.location})
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Notiz (optional)</label>
            <input
              type="text"
              placeholder="z. B. Prüfungstermin, Besonderheiten..."
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-2.5 rounded-xl text-xs"
            >
              {editingId ? 'Änderungen speichern' : 'Läufer speichern'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
              >
                Abbrechen
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Liste rechts */}
      <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-base font-bold text-slate-900">
            Alle Läufer ({data.skaters.length})
          </h2>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Läufer suchen..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredSkaters.map((sk) => {
            const grp = data.groups.find((g) => g.id === sk.groupId);
            const gColor = getGroupColor(grp?.color);

            return (
              <div
                key={sk.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-wrap items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm text-slate-900">{sk.name}</span>
                    {grp && (
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${gColor.bg} ${gColor.text} ${gColor.border}`}
                      >
                        {grp.name}
                      </span>
                    )}
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                      PIN: {sk.pin}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {(sk.assignedSlotIds || []).map((sid) => {
                      const sl = data.slots.find((x) => x.id === sid);
                      if (!sl) return null;
                      return (
                        <span
                          key={sid}
                          className="text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700"
                        >
                          {sl.scheduleType === 'single'
                            ? formatDateDE(sl.specificDate)
                            : getWeekdayShort(sl.dayOfWeek)}{' '}
                          {sl.startTime} ({sl.location})
                        </span>
                      );
                    })}
                    {(sk.patchSlotIds || []).map((sid) => {
                      const sl = data.slots.find((x) => x.id === sid);
                      if (!sl) return null;
                      return (
                        <span
                          key={`p-${sid}`}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded bg-violet-100 border border-violet-300 text-violet-800"
                        >
                          + Zusatzpatch: {getWeekdayShort(sl.dayOfWeek)} {sl.startTime} ({sl.location})
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => copyInviteForSkater(sk)}
                    title="WhatsApp-Einladung mit Link & PIN kopieren"
                    className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => startEdit(sk)}
                    title="Bearbeiten"
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteSkater(sk.id)}
                    title="Löschen"
                    className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-rose-50 text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   ZEITEN, ORTE, GRUPPEN, TRAINER & ROLLEN-LINKS VERWALTEN (Nur Admin)
   ============================================================================ */
function ManageSettingsView({ data, updateData, sortedSlots, showToast }) {
  // 1. Trainingszeiten Formular
  const emptySlotForm = {
    type: 'club',
    scheduleType: 'weekly',
    dayOfWeek: 2,
    specificDate: toISODate(new Date()),
    startTime: '14:00',
    endTime: '15:00',
    location: 'Schongau',
    note: '',
    allowPatchBooking: true,
  };
  const [slotForm, setSlotForm] = useState(emptySlotForm);
  const [editingSlotId, setEditingSlotId] = useState(null);

  const handleSaveSlot = (e) => {
    e.preventDefault();
    if (editingSlotId) {
      updateData((prev) => ({
        ...prev,
        slots: prev.slots.map((s) =>
          s.id === editingSlotId ? { ...s, ...slotForm, dayOfWeek: Number(slotForm.dayOfWeek) } : s
        ),
      }));
      setEditingSlotId(null);
      showToast('Trainingszeit aktualisiert');
    } else {
      const newSlot = {
        ...slotForm,
        dayOfWeek: Number(slotForm.dayOfWeek),
        id: `slot-${Date.now()}`,
      };
      updateData((prev) => ({
        ...prev,
        slots: [...prev.slots, newSlot],
      }));
      showToast('Trainingszeit hinzugefügt');
    }
    setSlotForm(emptySlotForm);
  };

  // 2. Leistungsgruppen Formular
  const emptyGroupForm = { name: '', color: 'sky', description: '', maxSize: 8 };
  const [groupForm, setGroupForm] = useState(emptyGroupForm);
  const [editingGroupId, setEditingGroupId] = useState(null);

  const handleSaveGroup = (e) => {
    e.preventDefault();
    if (!groupForm.name.trim()) return;
    if (editingGroupId) {
      updateData((prev) => ({
        ...prev,
        groups: prev.groups.map((g) =>
          g.id === editingGroupId ? { ...g, ...groupForm, maxSize: Number(groupForm.maxSize) } : g
        ),
      }));
      setEditingGroupId(null);
      showToast('Leistungsgruppe aktualisiert');
    } else {
      updateData((prev) => ({
        ...prev,
        groups: [
          ...prev.groups,
          { ...groupForm, maxSize: Number(groupForm.maxSize), id: `grp-${Date.now()}` },
        ],
      }));
      showToast('Leistungsgruppe angelegt');
    }
    setGroupForm(emptyGroupForm);
  };

  // 3. Trainer Formular
  const emptyTrainerForm = { name: '', role: 'trainer', qualification: '', preferredGroupIds: [] };
  const [trainerForm, setTrainerForm] = useState(emptyTrainerForm);
  const [editingTrainerId, setEditingTrainerId] = useState(null);

  const handleSaveTrainer = (e) => {
    e.preventDefault();
    if (!trainerForm.name.trim()) return;
    if (editingTrainerId) {
      updateData((prev) => ({
        ...prev,
        trainers: prev.trainers.map((t) =>
          t.id === editingTrainerId ? { ...t, ...trainerForm } : t
        ),
      }));
      setEditingTrainerId(null);
      showToast('Trainerprofil aktualisiert');
    } else {
      updateData((prev) => ({
        ...prev,
        trainers: [...prev.trainers, { ...trainerForm, id: `tr-${Date.now()}` }],
      }));
      showToast('Trainer hinzugefügt');
    }
    setTrainerForm(emptyTrainerForm);
  };

  const baseAppUrl = `${window.location.origin}${window.location.pathname}`;

  const copyRoleLink = (rolleParam, label) => {
    const url = `${baseAppUrl}?rolle=${rolleParam}`;
    navigator.clipboard?.writeText(url);
    showToast(`${label}-Link kopiert!`);
  };

  return (
    <div className="space-y-6">
      {/* Direkt-Links & Zugangsschutz für WhatsApp-Gruppen */}
      <div className="bg-white rounded-2xl border border-sky-200 p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Share2 className="w-4 h-4 text-sky-600" /> Links für WhatsApp-Gruppen &amp; Zugangsschutz
        </h2>
        <p className="text-xs text-slate-600 mt-1 mb-4">
          Teile in euren WhatsApp-Gruppen jeweils den passenden Rollen-Link. Läufer loggen sich immer mit ihrer
          persönlichen 4-stelligen PIN ein; für Trainer und Admins kannst du optional eine gemeinsame PIN festlegen.
        </p>

        <div className="grid md:grid-cols-3 gap-3 mb-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-xs text-slate-900">1. Läufer &amp; Eltern</div>
            <p className="text-[11px] text-slate-500 mt-0.5 mb-2">
              Öffnet nur das persönliche PIN-Login-Portal
            </p>
            <button
              onClick={() => copyRoleLink('laeufer', 'Läufer')}
              className="w-full py-1.5 px-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" /> Läufer-Link kopieren
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-xs text-slate-900">2. Nur Trainer</div>
            <p className="text-[11px] text-slate-500 mt-0.5 mb-2">
              Abstimmung, Wochenplan &amp; Eis-Anwesenheit
            </p>
            <button
              onClick={() => copyRoleLink('trainer', 'Trainer')}
              className="w-full py-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" /> Trainer-Link kopieren
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-xs text-slate-900">3. Admin-Trainer</div>
            <p className="text-[11px] text-slate-500 mt-0.5 mb-2">
              Volle Verwaltung von Zeiten, Läufern &amp; Plan
            </p>
            <button
              onClick={() => copyRoleLink('admin', 'Admin')}
              className="w-full py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" /> Admin-Link kopieren
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Trainer-PIN (optional, leer = ohne PIN)
            </label>
            <input
              type="text"
              placeholder="z. B. 5555"
              value={data.settings?.trainerPin || ''}
              onChange={(e) =>
                updateData((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, trainerPin: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Admin-PIN (optional, leer = ohne PIN)
            </label>
            <input
              type="text"
              placeholder="z. B. 9999"
              value={data.settings?.adminPin || ''}
              onChange={(e) =>
                updateData((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, adminPin: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-slate-300 px-3 py-2 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Trainingszeiten & Standorte verwalten */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-3">
          Trainingszeiten &amp; Eisstadien verwalten
        </h2>

        <form onSubmit={handleSaveSlot} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs mb-4">
          <div className="grid sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Trainingsart</label>
              <select
                value={slotForm.type}
                onChange={(e) => setSlotForm({ ...slotForm, type: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              >
                <option value="club">Vereinstraining (mit Trainer)</option>
                <option value="patch">Offenes Patch-Eis (Zusatzpatch)</option>
                <option value="free">Freies Training (Selbstzahler, kein Trainer)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Standort / Eisstadion</label>
              <select
                value={slotForm.location}
                onChange={(e) => setSlotForm({ ...slotForm, location: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Rhythmus</label>
              <select
                value={slotForm.scheduleType}
                onChange={(e) => setSlotForm({ ...slotForm, scheduleType: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              >
                <option value="weekly">Wöchentlich</option>
                <option value="single">Einzeltermin (konkretes Datum)</option>
              </select>
            </div>

            {slotForm.scheduleType === 'weekly' ? (
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Wochentag</label>
                <select
                  value={slotForm.dayOfWeek}
                  onChange={(e) => setSlotForm({ ...slotForm, dayOfWeek: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
                >
                  {WEEKDAYS.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Datum</label>
                <input
                  type="date"
                  value={slotForm.specificDate}
                  onChange={(e) => setSlotForm({ ...slotForm, specificDate: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
                />
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Startzeit</label>
              <input
                type="time"
                value={slotForm.startTime}
                onChange={(e) => setSlotForm({ ...slotForm, startTime: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Endzeit</label>
              <input
                type="time"
                value={slotForm.endTime}
                onChange={(e) => setSlotForm({ ...slotForm, endTime: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Hinweis / Eisbahn</label>
              <input
                type="text"
                placeholder="z. B. Eisbahn 1 oder Selbstzahler"
                value={slotForm.note}
                onChange={(e) => setSlotForm({ ...slotForm, note: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-3 rounded-xl"
              >
                {editingSlotId ? 'Speichern' : '+ Zeit anlegen'}
              </button>
              {editingSlotId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingSlotId(null);
                    setSlotForm(emptySlotForm);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-200 text-slate-700 font-semibold"
                >
                  Abbrechen
                </button>
              )}
            </div>
          </div>

          {slotForm.type === 'club' && (
            <label className="inline-flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={slotForm.allowPatchBooking}
                onChange={(e) => setSlotForm({ ...slotForm, allowPatchBooking: e.target.checked })}
                className="rounded text-violet-600"
              />
              <span className="text-slate-700 font-medium">
                Auch für andere Läufer als <strong>Zusatzpatch</strong> buchbar freigeben
              </span>
            </label>
          )}
        </form>

        <div className="space-y-2">
          {sortedSlots.map((slot) => (
            <div
              key={slot.id}
              className="p-3 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-900">
                  {slot.scheduleType === 'single'
                    ? `Einzeltermin ${formatDateDE(slot.specificDate)}`
                    : getWeekdayLabel(slot.dayOfWeek)}{' '}
                  • {slot.startTime}–{slot.endTime} Uhr
                </span>
                <span
                  className={`font-semibold px-2 py-0.5 rounded-full border ${getLocationBadge(
                    slot.location
                  )}`}
                >
                  {slot.location}
                </span>
                {slot.type === 'free' && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                    Freies Training
                  </span>
                )}
                {slot.type === 'patch' && (
                  <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 font-semibold">
                    Patch-Eis
                  </span>
                )}
                {slot.note && <span className="text-slate-500">({slot.note})</span>}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setEditingSlotId(slot.id);
                    setSlotForm({
                      type: slot.type || 'club',
                      scheduleType: slot.scheduleType || 'weekly',
                      dayOfWeek: slot.dayOfWeek ?? 2,
                      specificDate: slot.specificDate || toISODate(new Date()),
                      startTime: slot.startTime,
                      endTime: slot.endTime,
                      location: slot.location || 'Schongau',
                      note: slot.note || '',
                      allowPatchBooking: slot.allowPatchBooking ?? true,
                    });
                  }}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    updateData((prev) => ({
                      ...prev,
                      slots: prev.slots.filter((s) => s.id !== slot.id),
                    }));
                    showToast('Trainingszeit gelöscht');
                  }}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leistungsgruppen & Trainer nebeneinander */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Leistungsgruppen */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-3">Leistungsgruppen</h2>
          <form onSubmit={handleSaveGroup} className="space-y-2.5 text-xs mb-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <input
              type="text"
              required
              placeholder="Gruppenname (z. B. Eissternchen)"
              value={groupForm.name}
              onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={groupForm.color}
                onChange={(e) => setGroupForm({ ...groupForm, color: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              >
                {GROUP_COLORS.map((c) => (
                  <option key={c.id} value={c.id}>
                    Farbe: {c.label}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                max={30}
                placeholder="Max. Läufer"
                value={groupForm.maxSize}
                onChange={(e) => setGroupForm({ ...groupForm, maxSize: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              />
            </div>
            <input
              type="text"
              placeholder="Kurzbeschreibung / Niveau"
              value={groupForm.description}
              onChange={(e) => setGroupForm({ ...groupForm, description: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 rounded-xl"
              >
                {editingGroupId ? 'Speichern' : '+ Gruppe anlegen'}
              </button>
              {editingGroupId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingGroupId(null);
                    setGroupForm(emptyGroupForm);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-200 text-slate-700 font-semibold"
                >
                  Abbrechen
                </button>
              )}
            </div>
          </form>

          <div className="space-y-2">
            {data.groups.map((grp) => {
              const c = getGroupColor(grp.color);
              return (
                <div
                  key={grp.id}
                  className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className={`font-bold px-2 py-0.5 rounded-full border ${c.bg} ${c.text} ${c.border}`}>
                      {grp.name}
                    </span>
                    {grp.description && <p className="text-slate-500 mt-1">{grp.description}</p>}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingGroupId(grp.id);
                        setGroupForm({
                          name: grp.name,
                          color: grp.color,
                          description: grp.description || '',
                          maxSize: grp.maxSize || 8,
                        });
                      }}
                      className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        updateData((prev) => ({
                          ...prev,
                          groups: prev.groups.filter((g) => g.id !== grp.id),
                        }));
                        showToast('Gruppe gelöscht');
                      }}
                      className="p-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trainer & Rollen */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-3">Trainer &amp; Rechte</h2>
          <form onSubmit={handleSaveTrainer} className="space-y-2.5 text-xs mb-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="Name (z. B. Laura B.)"
                value={trainerForm.name}
                onChange={(e) => setTrainerForm({ ...trainerForm, name: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2"
              />
              <select
                value={trainerForm.role}
                onChange={(e) => setTrainerForm({ ...trainerForm, role: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 font-semibold"
              >
                <option value="trainer">Nur Trainer</option>
                <option value="admin">Admin-Trainer</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Lizenz / Hinweis (optional)"
              value={trainerForm.qualification}
              onChange={(e) => setTrainerForm({ ...trainerForm, qualification: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 rounded-xl"
              >
                {editingTrainerId ? 'Speichern' : '+ Trainer anlegen'}
              </button>
              {editingTrainerId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingTrainerId(null);
                    setTrainerForm(emptyTrainerForm);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-200 text-slate-700 font-semibold"
                >
                  Abbrechen
                </button>
              )}
            </div>
          </form>

          <div className="space-y-2">
            {data.trainers.map((tr) => (
              <div
                key={tr.id}
                className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{tr.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                        tr.role === 'admin'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {tr.role === 'admin' ? 'Admin' : 'Nur Trainer'}
                    </span>
                  </div>
                  {tr.qualification && <p className="text-slate-500 mt-0.5">{tr.qualification}</p>}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setEditingTrainerId(tr.id);
                      setTrainerForm({
                        name: tr.name,
                        role: tr.role || 'trainer',
                        qualification: tr.qualification || '',
                        preferredGroupIds: tr.preferredGroupIds || [],
                      });
                    }}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      updateData((prev) => ({
                        ...prev,
                        trainers: prev.trainers.filter((t) => t.id !== tr.id),
                      }));
                      showToast('Trainer entfernt');
                    }}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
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
  Trophy,
  Star,
  UserPlus,
  ClipboardList,
  KeyRound,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, onSnapshot, setDoc } from 'firebase/firestore';

// ============================================================================
// FIREBASE KONFIGURATION (TSV Peißenberg – Eiskunstlauf)
// ============================================================================
const firebaseConfig = {
  apiKey: 'AIzaSyCFkjdsZl18_Ba2c_60XxkBbcyE_vs2mIY',
  authDomain: 'trainingsplantsvpeissenbergek.firebaseapp.com',
  projectId: 'trainingsplantsvpeissenbergek',
  storageBucket: 'trainingsplantsvpeissenbergek.firebasestorage.app',
  messagingSenderId: '59253729470',
  appId: '1:59253729470:web:a68436d6705f336a8796ef',
  measurementId: 'G-M7C4DVBT1H',
};

const firebaseApp =
  getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const DOC_PATH = ['clubs', 'tsv-peissenberg-eiskunstlauf'];
const LOCAL_STORAGE_KEY = 'tsv_peissenberg_eiskunstlauf_v5';

// ============================================================================
// KONSTANTEN & HILFSFUNKTIONEN
// ============================================================================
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
  { id: 'Schongau', label: 'Schongau', badge: 'bg-sky-100 text-sky-900 border-sky-200' },
  { id: 'Peiting', label: 'Peiting', badge: 'bg-indigo-100 text-indigo-900 border-indigo-200' },
  {
    id: 'Peißenberg',
    label: 'Peißenberg (in Planung)',
    badge: 'bg-rose-100 text-rose-900 border-rose-200',
  },
  { id: 'Füssen', label: 'Füssen', badge: 'bg-teal-100 text-teal-900 border-teal-200' },
  { id: 'Pfronten', label: 'Pfronten', badge: 'bg-amber-100 text-amber-900 border-amber-200' },
];

const EVENT_LOCATIONS = [
  'Schongau',
  'Peiting',
  'Füssen',
  'Pfronten',
  'Oberstdorf',
  'Garmisch-Partenkirchen',
  'Peißenberg (in Planung)',
];

const GROUP_COLORS = [
  { id: 'sky', label: 'Eisblau', bg: 'bg-sky-100', text: 'text-sky-900', border: 'border-sky-300' },
  { id: 'cyan', label: 'Gletscher', bg: 'bg-cyan-100', text: 'text-cyan-900', border: 'border-cyan-300' },
  { id: 'emerald', label: 'Smaragd', bg: 'bg-emerald-100', text: 'text-emerald-900', border: 'border-emerald-300' },
  { id: 'teal', label: 'Türkis', bg: 'bg-teal-100', text: 'text-teal-900', border: 'border-teal-300' },
  { id: 'indigo', label: 'Königsblau', bg: 'bg-indigo-100', text: 'text-indigo-900', border: 'border-indigo-300' },
  { id: 'violet', label: 'Violett', bg: 'bg-violet-100', text: 'text-violet-900', border: 'border-violet-300' },
  { id: 'rose', label: 'TSV Rot', bg: 'bg-rose-100', text: 'text-rose-900', border: 'border-rose-300' },
  { id: 'amber', label: 'Gold', bg: 'bg-amber-100', text: 'text-amber-900', border: 'border-amber-300' },
];

function getGroupColor(colorId) {
  return GROUP_COLORS.find((c) => c.id === colorId) || GROUP_COLORS[0];
}

function getLocationBadge(locationName) {
  const found = LOCATIONS.find((l) => l.id === locationName);
  if (found) return found.badge;
  const l = (locationName || '').toLowerCase();
  if (l.includes('oberstdorf')) return 'bg-cyan-100 text-cyan-900 border-cyan-200';
  if (l.includes('garmisch')) return 'bg-emerald-100 text-emerald-900 border-emerald-200';
  return 'bg-slate-100 text-slate-800 border-slate-200';
}

function getWeekdayLabel(dayOfWeek) {
  return WEEKDAYS.find((w) => w.id === Number(dayOfWeek))?.label || 'Tag';
}

function getWeekdayShort(dayOfWeek) {
  return WEEKDAYS.find((w) => w.id === Number(dayOfWeek))?.short || '';
}

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysISO(days) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

function formatDateDE(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

function sortSlots(slots) {
  const dayOrder = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 0: 7 };
  return [...(slots || [])].sort((a, b) => {
    if (a.scheduleType === 'single' && b.scheduleType !== 'single') return 1;
    if (a.scheduleType !== 'single' && b.scheduleType === 'single') return -1;
    if (a.scheduleType === 'single' && b.scheduleType === 'single') {
      if (a.specificDate !== b.specificDate) {
        return (a.specificDate || '').localeCompare(b.specificDate || '');
      }
      return (a.startTime || '').localeCompare(b.startTime || '');
    }
    const da = dayOrder[Number(a.dayOfWeek)] || 8;
    const db = dayOrder[Number(b.dayOfWeek)] || 8;
    if (da !== db) return da - db;
    return (a.startTime || '').localeCompare(b.startTime || '');
  });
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

    (slots || []).forEach((slot) => {
      if (slot.scheduleType === 'single') {
        if (slot.specificDate === iso) {
          occurrences.push({
            dateStr: iso,
            dateObj: d,
            slot,
            key: `${iso}_${slot.id}`,
          });
        }
      } else if (Number(slot.dayOfWeek) === dow) {
        occurrences.push({
          dateStr: iso,
          dateObj: d,
          slot,
          key: `${iso}_${slot.id}`,
        });
      }
    });
  }

  return occurrences.sort((a, b) => {
    if (a.dateStr !== b.dateStr) return a.dateStr.localeCompare(b.dateStr);
    return (a.slot.startTime || '').localeCompare(b.slot.startTime || '');
  });
}

// ============================================================================
// STARTDATEN FÜR DEN VEREIN
// ============================================================================
function buildInitialData() {
  return {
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
        note: 'Basis & Aufbaugruppen',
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
        note: 'Kür & Wettkampfgruppen',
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
        id: 'grp-1',
        name: '1. Bambini & Eislaufschule',
        color: 'sky',
        description: 'Erste Schritte auf dem Eis, Gleichgewicht & Bremsen',
        maxSize: 10,
      },
      {
        id: 'grp-2',
        name: '2. Eissternchen Basis',
        color: 'cyan',
        description: 'Vorwärts-/Rückwärtslaufen, Bögen & erste Dreier',
        maxSize: 9,
      },
      {
        id: 'grp-3',
        name: '3. Freiläufer Bronze / Silber',
        color: 'emerald',
        description: 'Übersetzen, Standpirouette & erste Einfachsprünge',
        maxSize: 8,
      },
      {
        id: 'grp-4',
        name: '4. Figurenläufer & Kunstläufer',
        color: 'teal',
        description: 'Salchow, Toeloop, Rittberger, Sitz- & Waagepirouette',
        maxSize: 8,
      },
      {
        id: 'grp-5',
        name: '5. Kürklasse & Nachwuchs',
        color: 'indigo',
        description: 'Flip, Lutz, Axel, Kombinationspirouetten & Kür',
        maxSize: 7,
      },
      {
        id: 'grp-6',
        name: '6. Wettkampf & Leistungsgruppe',
        color: 'rose',
        description: 'Doppelsprünge, Meisterschaftsprogramme & Kadertraining',
        maxSize: 6,
      },
    ],
    trainers: [
      {
        id: 'tr-1',
        name: 'Anna Weber',
        role: 'admin',
        qualification: 'Abteilungsleitung / C-Lizenz Leistungssport',
        preferredGroupIds: ['grp-6', 'grp-5'],
      },
      {
        id: 'tr-2',
        name: 'Lukas Huber',
        role: 'trainer',
        qualification: 'Trainer Freiläufer & Figurenläufer',
        preferredGroupIds: ['grp-3', 'grp-4'],
      },
      {
        id: 'tr-3',
        name: 'Sarah Meier',
        role: 'trainer',
        qualification: 'Übungsleiterin Bambini & Eissternchen',
        preferredGroupIds: ['grp-1', 'grp-2'],
      },
      {
        id: 'tr-4',
        name: 'Julia König',
        role: 'trainer',
        qualification: 'Co-Trainerin & Pirouetten',
        preferredGroupIds: ['grp-4', 'grp-5'],
      },
    ],
    skaters: [
      {
        id: 'sk-1',
        name: 'Mia Lindner',
        groupId: 'grp-1',
        pin: '1111',
        assignedSlotIds: ['slot-di-14', 'slot-sa-1130'],
        patchSlotIds: [],
        freeSlotIds: [],
        note: '',
      },
      {
        id: 'sk-2',
        name: 'Emma Bauer',
        groupId: 'grp-2',
        pin: '2222',
        assignedSlotIds: ['slot-do-14', 'slot-sa-1130'],
        patchSlotIds: [],
        freeSlotIds: ['slot-free-fuessen'],
        note: '',
      },
      {
        id: 'sk-3',
        name: 'Hannah Wagner',
        groupId: 'grp-3',
        pin: '3333',
        assignedSlotIds: ['slot-di-14', 'slot-do-14'],
        patchSlotIds: ['slot-patch-fr'],
        freeSlotIds: [],
        note: '',
      },
      {
        id: 'sk-4',
        name: 'Sophie Becker',
        groupId: 'grp-4',
        pin: '4444',
        assignedSlotIds: ['slot-di-14', 'slot-sa-1130'],
        patchSlotIds: [],
        freeSlotIds: ['slot-free-fuessen'],
        note: '',
      },
      {
        id: 'sk-5',
        name: 'Elena Richter',
        groupId: 'grp-5',
        pin: '5555',
        assignedSlotIds: ['slot-do-15', 'slot-sa-1130'],
        patchSlotIds: ['slot-di-14'],
        freeSlotIds: ['slot-free-pfronten'],
        note: 'Nachwuchskader',
      },
      {
        id: 'sk-6',
        name: 'Amelie Klein',
        groupId: 'grp-6',
        pin: '6666',
        assignedSlotIds: ['slot-do-15', 'slot-sa-1130'],
        patchSlotIds: [],
        freeSlotIds: [],
        note: 'Kader',
      },
    ],
    availability: {
      'tr-1': { 'slot-di-14': 'yes', 'slot-do-14': 'no', 'slot-do-15': 'yes', 'slot-sa-1130': 'yes' },
      'tr-2': { 'slot-di-14': 'yes', 'slot-do-14': 'yes', 'slot-do-15': 'yes', 'slot-sa-1130': 'yes' },
      'tr-3': { 'slot-di-14': 'yes', 'slot-do-14': 'yes', 'slot-do-15': 'maybe', 'slot-sa-1130': 'yes' },
      'tr-4': { 'slot-di-14': 'maybe', 'slot-do-14': 'yes', 'slot-do-15': 'yes', 'slot-sa-1130': 'yes' },
    },
    plan: {
      'slot-di-14': [
        { id: 'asg-1', groupId: 'grp-1', trainerId: 'tr-3' },
        { id: 'asg-2', groupId: 'grp-3', trainerId: 'tr-2' },
        { id: 'asg-3', groupId: 'grp-4', trainerId: 'tr-1' },
      ],
      'slot-do-14': [
        { id: 'asg-4', groupId: 'grp-2', trainerId: 'tr-3' },
        { id: 'asg-5', groupId: 'grp-3', trainerId: 'tr-2' },
      ],
      'slot-do-15': [
        { id: 'asg-6', groupId: 'grp-5', trainerId: 'tr-4' },
        { id: 'asg-7', groupId: 'grp-6', trainerId: 'tr-1' },
      ],
      'slot-sa-1130': [
        { id: 'asg-8', groupId: 'grp-1', trainerId: 'tr-3' },
        { id: 'asg-9', groupId: 'grp-2', trainerId: 'tr-2' },
        { id: 'asg-10', groupId: 'grp-4', trainerId: 'tr-4' },
        { id: 'asg-11', groupId: 'grp-6', trainerId: 'tr-1' },
      ],
    },
    individualTrainings: [
      {
        id: 'ind-1',
        slotId: 'slot-do-15',
        skaterId: 'sk-6',
        trainerId: 'tr-1',
        durationTopic: '20 Min. Kürprogramm & Doppelsalchow',
      },
      {
        id: 'ind-2',
        slotId: 'slot-sa-1130',
        skaterId: 'sk-5',
        trainerId: 'tr-4',
        durationTopic: '15 Min. Axel & Kombinationspirouette',
      },
    ],
    events: [
      {
        id: 'evt-comp-1',
        eventType: 'competition',
        title: 'Oberbayerischer Nachwuchspokal',
        startDate: addDaysISO(18),
        endDate: addDaysISO(19),
        startTime: '08:30',
        endTime: '17:00',
        location: 'Oberstdorf',
        registrationDeadline: addDaysISO(7),
        categories: 'Elemente, Freiläufer, Figurenläufer, Kunstläufer, Nachwuchs',
        coachIds: ['tr-1', 'tr-2'],
        targetGroupId: 'all',
        allowRsvp: true,
        description:
          'Treffpunkt 60 Min. vor dem Einlaufen an der Eishalle 1. Vereinsjacke mitbringen!',
      },
      {
        id: 'evt-club-1',
        eventType: 'club_event',
        title: 'Großes Vereins-Schaulaufen & Prüfungstag',
        startDate: addDaysISO(26),
        endDate: '',
        startTime: '14:00',
        endTime: '17:30',
        location: 'Peiting',
        registrationDeadline: addDaysISO(12),
        categories: 'Alle Gruppen & Vereinsmitglieder',
        coachIds: ['tr-1', 'tr-2', 'tr-3', 'tr-4'],
        targetGroupId: 'all',
        allowRsvp: true,
        description:
          'Abnahme der Eissternchen- & Freiläuferprüfungen, anschließend gemeinsames Schaulaufen.',
      },
    ],
    eventRsvps: {},
    rsvps: {},
    attendance: {},
  };
}

// ============================================================================
// HAUPTKOMPONENTE
// ============================================================================
export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...buildInitialData(), ...parsed };
      }
    } catch {
      // ignorieren
    }
    return buildInitialData();
  });

  const [syncStatus, setSyncStatus] = useState('connecting');
  const [syncErrorMsg, setSyncErrorMsg] = useState('');

  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const lockedRoleParam = urlParams.get('rolle'); // 'laeufer' | 'trainer' | 'admin' | null

  const initialRole = useMemo(() => {
    if (lockedRoleParam === 'laeufer') return 'skater';
    if (lockedRoleParam === 'trainer') return 'trainer';
    if (lockedRoleParam === 'admin') return 'admin';
    return 'admin';
  }, [lockedRoleParam]);

  const [role, setRole] = useState(initialRole);
  const [activeTab, setActiveTab] = useState(
    initialRole === 'skater' ? 'skater-portal' : 'plan'
  );

  // Läufer-PIN-Login
  const [loggedInSkaterId, setLoggedInSkaterId] = useState('');
  const [selectedSkaterLoginId, setSelectedSkaterLoginId] = useState('');
  const [skaterPinInput, setSkaterPinInput] = useState('');
  const [skaterLoginError, setSkaterLoginError] = useState('');

  // Optionaler Staff-PIN-Schutz
  const [unlockedStaffRoles, setUnlockedStaffRoles] = useState({
    trainer: false,
    admin: false,
  });
  const [staffPinInput, setStaffPinInput] = useState('');
  const [staffPinError, setStaffPinError] = useState('');

  const [toast, setToast] = useState('');
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  // Echtzeit-Synchronisation mit Firebase Firestore
  useEffect(() => {
    const docRef = doc(db, ...DOC_PATH);
    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const remoteData = snapshot.data();
          const base = buildInitialData();
          setData((prev) => ({
            ...base,
            ...prev,
            ...remoteData,
            settings: { ...base.settings, ...(remoteData.settings || {}) },
            individualTrainings: remoteData.individualTrainings || [],
            events: remoteData.events || [],
            eventRsvps: remoteData.eventRsvps || {},
          }));
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(remoteData));
          } catch {
            // ignorieren
          }
          setSyncStatus('connected');
          setSyncErrorMsg('');
        } else {
          const initial = buildInitialData();
          setDoc(docRef, initial)
            .then(() => {
              setSyncStatus('connected');
              setSyncErrorMsg('');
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

  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignorieren
      }
      const docRef = doc(db, ...DOC_PATH);
      setDoc(docRef, next)
        .then(() => {
          setSyncStatus('connected');
          setSyncErrorMsg('');
        })
        .catch((err) => {
          setSyncStatus('error');
          setSyncErrorMsg(err?.message || 'Cloud-Speicherung fehlgeschlagen');
        });
      return next;
    });
  };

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

  const handleSkaterLogin = (e) => {
    e.preventDefault();
    const skater = data.skaters.find((s) => s.id === selectedSkaterLoginId);
    if (!skater) {
      setSkaterLoginError('Bitte wähle zuerst deinen Namen aus.');
      return;
    }
    if (
      skater.pin &&
      String(skater.pin).trim() !== String(skaterPinInput).trim()
    ) {
      setSkaterLoginError(
        'Die eingegebene PIN stimmt nicht. Bitte prüfe deine persönliche PIN.'
      );
      return;
    }
    setLoggedInSkaterId(skater.id);
    setSkaterPinInput('');
    setSkaterLoginError('');
    showToast(`Willkommen zurück, ${skater.name}!`);
  };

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
  const upcomingOccurrences = useMemo(
    () => getUpcomingOccurrences(sortedSlots, 21),
    [sortedSlots]
  );

  const upcomingEventsCount = useMemo(() => {
    const today = toISODate(new Date());
    return (data.events || []).filter(
      (ev) => (ev.endDate || ev.startDate || '') >= today
    ).length;
  }, [data.events]);

  const getSkaterSlotRelation = (skater, slotId) => {
    if (!skater) return null;
    if ((skater.assignedSlotIds || []).includes(slotId)) return 'assigned';
    if ((skater.patchSlotIds || []).includes(slotId)) return 'patch';
    if ((skater.freeSlotIds || []).includes(slotId)) return 'free';
    return null;
  };

  const getSkatersForSlot = (slotId) => {
    return (data.skaters || [])
      .map((sk) => ({
        skater: sk,
        relation: getSkaterSlotRelation(sk, slotId),
      }))
      .filter((item) => item.relation !== null);
  };

  // Automatischer Plan-Generator mit 1:1 Trainer-Gruppen-Zuordnung
  const generateSmartPlan = () => {
    const nextPlan = { ...(data.plan || {}) };
    const trainerLoad = {};
    (data.trainers || []).forEach((t) => {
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

      const availableTrainers = (data.trainers || [])
        .map((tr) => ({
          trainer: tr,
          status: data.availability?.[tr.id]?.[slot.id] || 'unknown',
        }))
        .filter((x) => x.status === 'yes' || x.status === 'maybe');

      const assignments = [];
      const usedTrainerIds = new Set();

      groupIdsPresent.forEach((groupId) => {
        const candidates = [...availableTrainers]
          .filter((c) => !usedTrainerIds.has(c.trainer.id))
          .sort((a, b) => {
            const aStatus = a.status === 'yes' ? 0 : 1;
            const bStatus = b.status === 'yes' ? 0 : 1;
            if (aStatus !== bStatus) return aStatus - bStatus;

            const aPref = (a.trainer.preferredGroupIds || []).includes(groupId)
              ? 0
              : 1;
            const bPref = (b.trainer.preferredGroupIds || []).includes(groupId)
              ? 0
              : 1;
            if (aPref !== bPref) return aPref - bPref;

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
    showToast('Trainingsplan (1:1 Trainer-Gruppen-Aufteilung) erstellt!');
  };

  // WhatsApp-Export inklusive Einzeltraining (1:1) & Zusatzpatches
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

      lines.push(
        `*${dayTitle}, ${slot.startTime}–${slot.endTime} Uhr (${slot.location})*${typeTag}`
      );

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
            const grpCount = enrolled.filter(
              (e) => e.skater.groupId === asg.groupId
            ).length;
            lines.push(
              `• ${grp?.name || 'Gruppe'} (${grpCount} Läufer): Trainer *${
                tr?.name || 'OFFEN!'
              }*`
            );
          });
        }
        if (patchCount > 0) {
          lines.push(`  ↳ davon ${patchCount}x Zusatzpatch gebucht`);
        }

        const slotInds = (data.individualTrainings || []).filter(
          (ind) => ind.slotId === slot.id
        );
        slotInds.forEach((ind) => {
          const sk = data.skaters.find((s) => s.id === ind.skaterId);
          const tr = data.trainers.find((t) => t.id === ind.trainerId);
          lines.push(
            `  ⭐ Einzeltraining (1:1): *${sk?.name || 'Läufer'}* mit *${
              tr?.name || 'Trainer'
            }* (${ind.durationTopic || '15 Min.'})`
          );
        });
      }
      lines.push('');
    });

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines.join('\n'));
      showToast('Trainingsplan für WhatsApp kopiert!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium no-print">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 no-print">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-600 to-slate-900 text-white flex items-center justify-center font-bold shadow-sm">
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

          {/* Rollen-Umschalter (wenn kein fester ?rolle=... Link aktiv ist) */}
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

        {/* Navigation für Admin & Trainer */}
        {(role === 'admin' || role === 'trainer') && !isStaffLocked && (
          <div className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto border-t border-slate-100">
            <button
              onClick={() => setActiveTab('plan')}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                activeTab === 'plan'
                  ? 'border-rose-600 text-rose-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-4 h-4" /> Trainingsplan
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                activeTab === 'events'
                  ? 'border-rose-600 text-rose-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <Trophy className="w-4 h-4" /> Termine &amp; Wettkämpfe
              {upcomingEventsCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900">
                  {upcomingEventsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('vote')}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                activeTab === 'vote'
                  ? 'border-rose-600 text-rose-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="w-4 h-4" /> Trainer-Abstimmung
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                activeTab === 'attendance'
                  ? 'border-rose-600 text-rose-700'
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
                      ? 'border-rose-600 text-rose-700'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Users className="w-4 h-4" /> Läufer &amp; PINs
                </button>
                <button
                  onClick={() => setActiveTab('manage')}
                  className={`px-4 py-2.5 text-sm font-semibold border-b-2 whitespace-nowrap flex items-center gap-2 transition ${
                    activeTab === 'manage'
                      ? 'border-rose-600 text-rose-700'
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

        {/* 1. LÄUFER-PORTAL MIT PERSÖNLICHER PIN */}
        {role === 'skater' ? (
          !loggedInSkaterId ? (
            <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Persönlicher Läufer-Login</h2>
              <p className="text-sm text-slate-600 mt-1">
                Wähle deinen Namen und gib deine persönliche PIN ein, um deine Trainingszeiten, Wettkämpfe und
                Zusatzpatches zu öffnen.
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
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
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
                    Persönliche PIN (4–6 Ziffern)
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="PIN eingeben"
                    value={skaterPinInput}
                    onChange={(e) => {
                      setSkaterPinInput(e.target.value);
                      setSkaterLoginError('');
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base tracking-widest font-mono"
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
                  <p className="font-semibold text-slate-700 mb-1">Test-PINs zum Ausprobieren:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.skaters.slice(0, 6).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setSelectedSkaterLoginId(s.id);
                          setSkaterPinInput(s.pin || '');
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
                getSkatersForSlot={getSkatersForSlot}
                generateSmartPlan={generateSmartPlan}
                copyPlanToWhatsApp={copyPlanToWhatsApp}
                showToast={showToast}
              />
            )}

            {activeTab === 'events' && (
              <EventsManagementView
                data={data}
                updateData={updateData}
                isAdmin={role === 'admin'}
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
   LÄUFER-PORTAL (PIN ändern, Wettkämpfe, Stammzeiten, Einzeltraining, Patch)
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
  const [eventNoteDrafts, setEventNoteDrafts] = useState({});

  // Zustände für die selbstständige PIN-Änderung durch den Läufer
  const [showPinEditor, setShowPinEditor] = useState(false);
  const [currentPinCheck, setCurrentPinCheck] = useState('');
  const [newPinDraft, setNewPinDraft] = useState('');
  const [confirmPinDraft, setConfirmPinDraft] = useState('');
  const [pinChangeError, setPinChangeError] = useState('');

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
  const myIndividuals = (data.individualTrainings || []).filter(
    (ind) => ind.skaterId === skater.id
  );

  const myActiveSlotIds = new Set([
    ...assignedIds,
    ...patchIds,
    ...freeIds,
    ...myIndividuals.map((i) => i.slotId),
  ]);

  const myOccurrences = upcomingOccurrences.filter((occ) =>
    myActiveSlotIds.has(occ.slot.id)
  );

  const bookablePatchSlots = sortedSlots.filter(
    (s) =>
      (s.type === 'patch' || (s.type === 'club' && s.allowPatchBooking)) &&
      !assignedIds.includes(s.id)
  );

  const freeTrainingSlots = sortedSlots.filter((s) => s.type === 'free');

  // Relevante kommende Wettkämpfe & Vereinstermine
  const relevantEvents = useMemo(() => {
    const today = toISODate(new Date());
    return (data.events || []).filter((ev) => {
      if ((ev.endDate || ev.startDate || '') < today) return false;
      if (ev.targetGroupId === 'trainers_only') return false;
      if (
        ev.targetGroupId &&
        ev.targetGroupId !== 'all' &&
        ev.targetGroupId !== skater.groupId
      ) {
        return false;
      }
      return true;
    });
  }, [data.events, skater.groupId]);

  const handleSaveOwnPin = (e) => {
    e.preventDefault();
    setPinChangeError('');

    if (
      skater.pin &&
      String(currentPinCheck).trim() !== String(skater.pin).trim()
    ) {
      setPinChangeError('Deine aktuelle PIN stimmt nicht.');
      return;
    }

    const cleanNewPin = String(newPinDraft || '').trim();
    if (!/^\d{4,6}$/.test(cleanNewPin)) {
      setPinChangeError('Bitte gib eine 4- bis 6-stellige Zahlen-PIN ein.');
      return;
    }

    if (cleanNewPin !== String(confirmPinDraft || '').trim()) {
      setPinChangeError('Die beiden neuen PINs stimmen nicht überein.');
      return;
    }

    updateData((prev) => ({
      ...prev,
      skaters: prev.skaters.map((s) =>
        s.id === skater.id ? { ...s, pin: cleanNewPin } : s
      ),
    }));

    setCurrentPinCheck('');
    setNewPinDraft('');
    setConfirmPinDraft('');
    setPinChangeError('');
    setShowPinEditor(false);
    showToast('Deine persönliche PIN wurde gespeichert!');
  };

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
    const nextFreeIds = exists
      ? freeIds.filter((id) => id !== slotId)
      : [...freeIds, slotId];

    updateData((prev) => ({
      ...prev,
      skaters: prev.skaters.map((s) =>
        s.id === skater.id ? { ...s, freeSlotIds: nextFreeIds } : s
      ),
    }));
    showToast(
      exists ? 'Freies Training abgewählt' : 'Freies Training hinzugefügt'
    );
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

  const setEventRsvp = (evId, status) => {
    const personKey = `sk_${skater.id}`;
    const rsvpKey = `${evId}_${personKey}`;
    const note =
      eventNoteDrafts[evId] !== undefined
        ? eventNoteDrafts[evId]
        : data.eventRsvps?.[rsvpKey]?.note || '';

    updateData((prev) => ({
      ...prev,
      eventRsvps: {
        ...(prev.eventRsvps || {}),
        [rsvpKey]: {
          eventId: evId,
          personKey,
          personName: skater.name,
          personRole: 'skater',
          status,
          note,
          updatedAt: new Date().toISOString(),
        },
      },
    }));
    showToast(
      status === 'yes' ? 'Termin zugesagt!' : 'Termin abgesagt'
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Profil-Kopf & PIN selbst festlegen / ändern */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-bold text-slate-900">
                Hallo, {skater.name}!
              </h2>
              {group && (
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${groupColor.bg} ${groupColor.text} ${groupColor.border}`}
                >
                  {group.name}
                </span>
              )}
              {myIndividuals.length > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 border border-rose-300">
                  <Star className="w-3 h-3 text-rose-600" />
                  {myIndividuals.length} Einzeltraining (1:1)
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Deine Stammzeiten sind fest hinterlegt – hier kannst du Termine
              zu-/absagen, Zusatzpatches buchen und deine persönliche PIN ändern.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowPinEditor((prev) => !prev);
                setCurrentPinCheck('');
                setNewPinDraft('');
                setConfirmPinDraft('');
                setPinChangeError('');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200"
            >
              <KeyRound className="w-3.5 h-3.5" />
              {showPinEditor ? 'PIN-Formular schließen' : 'Persönliche PIN ändern'}
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              <LogOut className="w-3.5 h-3.5" /> Abmelden
            </button>
          </div>
        </div>

        {(showPinEditor || !skater.pin) && (
          <form
            onSubmit={handleSaveOwnPin}
            className="p-4 rounded-xl bg-slate-50 border border-sky-200 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-sky-600" />
                {skater.pin
                  ? 'Eigene persönliche PIN ändern'
                  : 'Persönliche PIN jetzt selbst festlegen'}
              </span>
              <span className="text-[11px] text-slate-500">4 bis 6 Ziffern</span>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              {skater.pin && (
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">
                    Aktuelle PIN *
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={currentPinCheck}
                    onChange={(e) => {
                      setCurrentPinCheck(e.target.value);
                      setPinChangeError('');
                    }}
                    placeholder="Bisherige PIN"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono tracking-widest"
                    required
                  />
                </div>
              )}
              <div>
                <label className="block font-semibold text-slate-600 mb-1">
                  Neue Wunsch-PIN *
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={newPinDraft}
                  onChange={(e) => {
                    setNewPinDraft(e.target.value);
                    setPinChangeError('');
                  }}
                  placeholder="z. B. 4829"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono tracking-widest"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 mb-1">
                  Neue PIN bestätigen *
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={confirmPinDraft}
                  onChange={(e) => {
                    setConfirmPinDraft(e.target.value);
                    setPinChangeError('');
                  }}
                  placeholder="PIN wiederholen"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono tracking-widest"
                  required
                />
              </div>
            </div>

            {pinChangeError && (
              <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                {pinChangeError}
              </p>
            )}

            <div className="flex justify-end gap-2">
              {skater.pin && (
                <button
                  type="button"
                  onClick={() => setShowPinEditor(false)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-semibold"
                >
                  Abbrechen
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold"
              >
                Neue PIN speichern
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Wettkämpfe & Vereinstermine */}
      {relevantEvents.length > 0 && (
        <div className="bg-white rounded-2xl border border-amber-200 p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-600" /> Wettkämpfe &amp; Vereinstermine
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {relevantEvents.map((ev) => {
              const isComp = ev.eventType === 'competition';
              const personKey = `sk_${skater.id}`;
              const myRsvp = data.eventRsvps?.[`${ev.id}_${personKey}`];
              const coaches = (ev.coachIds || [])
                .map((cid) => data.trainers.find((t) => t.id === cid)?.name)
                .filter(Boolean);

              return (
                <div
                  key={ev.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                    isComp
                      ? 'bg-amber-50/50 border-amber-200'
                      : 'bg-sky-50/40 border-sky-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          isComp
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-sky-100 text-sky-900'
                        }`}
                      >
                        {isComp ? 'Wettkampf' : 'Vereinstermin'}
                      </span>
                      {ev.location && (
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${getLocationBadge(
                            ev.location
                          )}`}
                        >
                          {ev.location}
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-sm text-slate-900">{ev.title}</h4>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5">
                      {formatDateDE(ev.startDate)}
                      {ev.endDate && ev.endDate !== ev.startDate
                        ? ` – ${formatDateDE(ev.endDate)}`
                        : ''}
                      {ev.startTime ? ` • ${ev.startTime} Uhr` : ''}
                    </p>
                    {ev.registrationDeadline && (
                      <p className="text-[11px] font-bold text-rose-700 mt-1">
                        Meldeschluss: {formatDateDE(ev.registrationDeadline)}
                      </p>
                    )}
                    {ev.categories && (
                      <p className="text-[11px] text-slate-600 mt-1">
                        {isComp ? 'Startklassen:' : 'Teilnehmer:'} {ev.categories}
                      </p>
                    )}
                    {coaches.length > 0 && (
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Betreuung: {coaches.join(', ')}
                      </p>
                    )}
                    {ev.description && (
                      <p className="text-xs text-slate-500 mt-1.5">{ev.description}</p>
                    )}
                  </div>

                  {ev.allowRsvp !== false && (
                    <div className="space-y-2 pt-2 border-t border-slate-200/70">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEventRsvp(ev.id, 'yes')}
                          className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-bold ${
                            myRsvp?.status === 'yes'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-700'
                          }`}
                        >
                          Zusagen
                        </button>
                        <button
                          onClick={() => setEventRsvp(ev.id, 'no')}
                          className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-bold ${
                            myRsvp?.status === 'no'
                              ? 'bg-rose-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-700'
                          }`}
                        >
                          Absagen
                        </button>
                      </div>
                      {myRsvp && (
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            placeholder={
                              myRsvp.status === 'yes'
                                ? 'Startklasse / Notiz...'
                                : 'Absagegrund (optional)...'
                            }
                            value={
                              eventNoteDrafts[ev.id] !== undefined
                                ? eventNoteDrafts[ev.id]
                                : myRsvp.note || ''
                            }
                            onChange={(e) =>
                              setEventNoteDrafts((prev) => ({
                                ...prev,
                                [ev.id]: e.target.value,
                              }))
                            }
                            className="flex-1 text-xs rounded-lg border border-slate-300 bg-white px-2.5 py-1"
                          />
                          <button
                            onClick={() => setEventRsvp(ev.id, myRsvp.status)}
                            className="px-2.5 py-1 rounded-lg bg-slate-800 text-white text-xs font-bold"
                          >
                            OK
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Feste Stammzeiten */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Lock className="w-4 h-4 text-sky-600" /> Meine festen Vereins-Trainingszeiten
          </h3>
          <span className="text-[11px] font-medium text-slate-500">
            Vom Verein zugewiesen
          </span>
        </div>
        {assignedIds.length === 0 ? (
          <p className="text-sm text-slate-500">
            Dir sind aktuell noch keine festen Stammzeiten zugewiesen.
          </p>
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
                    <div className="text-xs text-slate-500 mt-0.5">
                      {slot.note || 'Vereinstraining'}
                    </div>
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

      {/* Termine der nächsten 3 Wochen – Zu- & Absagen */}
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
              const isPatch =
                patchIds.includes(occ.slot.id) &&
                !assignedIds.includes(occ.slot.id);
              const isFree = occ.slot.type === 'free';
              const slotInds = myIndividuals.filter(
                (ind) => ind.slotId === occ.slot.id
              );
              const rsvpKey = `${occ.key}_${skater.id}`;
              const currentRsvp = data.rsvps?.[rsvpKey];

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
                          {getWeekdayShort(occ.dateObj.getDay())},{' '}
                          {formatDateDE(occ.dateStr)}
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
                        {slotInds.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 border border-rose-300">
                            <Star className="w-3 h-3 text-rose-600" /> Einzeltraining • 1:1
                          </span>
                        )}
                        {isFree && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                            Freies Training • Kein Trainer
                          </span>
                        )}
                      </div>
                      {occ.slot.note && (
                        <p className="text-xs text-slate-500 mt-1">{occ.slot.note}</p>
                      )}
                      {slotInds.map((ind) => {
                        const tr = data.trainers.find((t) => t.id === ind.trainerId);
                        return (
                          <p
                            key={ind.id}
                            className="text-xs text-rose-800 font-semibold mt-1"
                          >
                            ⭐ Einzeltraining mit {tr?.name || 'Trainer'}:{' '}
                            {ind.durationTopic}
                          </p>
                        );
                      })}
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
                          setReasonDrafts((prev) => ({
                            ...prev,
                            [occ.key]: e.target.value,
                          }))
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
          Hier kannst du zusätzliche Eiszeiten über Patch dazubuchen. Gebuchte Zeiten
          erscheinen sofort in deinem Kalender und sind für Trainer als{' '}
          <strong>Zusatzpatch</strong> gekennzeichnet.
        </p>

        {bookablePatchSlots.length === 0 ? (
          <p className="text-sm text-slate-500">
            Aktuell sind keine weiteren Patch-Zeiten freigegeben.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {bookablePatchSlots.map((slot) => {
              const isBooked = patchIds.includes(slot.id);
              return (
                <div
                  key={slot.id}
                  className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                    isBooked
                      ? 'bg-violet-50/70 border-violet-300'
                      : 'bg-slate-50 border-slate-200'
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
                      {slot.note ||
                        (slot.type === 'patch'
                          ? 'Offenes Patch-Eis'
                          : 'Vereins-Eiszeit')}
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

      {/* Freies Training (Füssen & Pfronten etc.) */}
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
          Zusätzliche freie Eiszeiten außerhalb des Vereinsbetriebs (nicht vom Verein
          bezahlt, ohne Trainer). Wähle aus, welche Termine für dich infrage kommen.
        </p>

        {freeTrainingSlots.length === 0 ? (
          <p className="text-sm text-slate-500">
            Aktuell keine freien Trainingszeiten eingetragen.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {freeTrainingSlots.map((slot) => {
              const isSelected = freeIds.includes(slot.id);
              return (
                <div
                  key={slot.id}
                  className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : 'bg-slate-50 border-slate-200'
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
   TRAININGSPLAN (1:1 Trainer-Gruppen + Einzeltraining 1:1)
   ============================================================================ */
function TrainingPlanView({
  data,
  updateData,
  isAdmin,
  sortedSlots,
  getSkatersForSlot,
  generateSmartPlan,
  copyPlanToWhatsApp,
  showToast,
}) {
  const [selectedGroupToAdd, setSelectedGroupToAdd] = useState({});
  const [openIndSlotId, setOpenIndSlotId] = useState(null);
  const [indSkaterId, setIndSkaterId] = useState('');
  const [indTrainerId, setIndTrainerId] = useState('');
  const [indDurationTopic, setIndDurationTopic] = useState(
    '15 Min. Kürprogramm & Sprünge'
  );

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

  const addIndividualTraining = (slotId) => {
    const sId = indSkaterId || data.skaters[0]?.id;
    const tId = indTrainerId || data.trainers[0]?.id;
    if (!sId || !tId) return;
    const newInd = {
      id: `ind-${Date.now()}`,
      slotId,
      skaterId: sId,
      trainerId: tId,
      durationTopic: indDurationTopic.trim() || '15 Min. Einzeltraining',
    };
    updateData((prev) => ({
      ...prev,
      individualTrainings: [...(prev.individualTrainings || []), newInd],
    }));
    setOpenIndSlotId(null);
    showToast('Einzeltraining (1:1) eingeteilt!');
  };

  const removeIndividualTraining = (indId) => {
    updateData((prev) => ({
      ...prev,
      individualTrainings: (prev.individualTrainings || []).filter(
        (i) => i.id !== indId
      ),
    }));
    showToast('Einzeltraining entfernt');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Wochen-Trainingsplan</h2>
          <p className="text-xs text-slate-500">
            1:1 Trainer-Gruppen-Zuteilung, Einzeltrainings (1:1) &amp; Zusatzpatches im Überblick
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

      <div className="grid md:grid-cols-2 gap-4">
        {sortedSlots.map((slot) => {
          const enrolled = getSkatersForSlot(slot.id);
          const patchEnrolled = enrolled.filter((e) => e.relation === 'patch');
          const assignments = data.plan?.[slot.id] || [];
          const slotInds = (data.individualTrainings || []).filter(
            (ind) => ind.slotId === slot.id
          );
          const isFree = slot.type === 'free';
          const isPatchOnly = slot.type === 'patch';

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
                    {slot.note && (
                      <p className="text-xs text-slate-500 mt-1.5">{slot.note}</p>
                    )}
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">
                      <Users className="w-3.5 h-3.5 text-sky-600" /> {enrolled.length}{' '}
                      Läufer
                    </span>
                    {patchEnrolled.length > 0 && (
                      <div className="mt-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800">
                          <Ticket className="w-3 h-3" /> {patchEnrolled.length}x
                          Zusatzpatch
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {isFree ? (
                  <div className="py-4 text-xs text-slate-600 space-y-2">
                    <p className="font-medium text-emerald-800">
                      Kein Vereinstrainer erforderlich (Eigenständiges Training /
                      Selbstzahler).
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
                  <div className="py-3 space-y-3">
                    {hasMissingTrainer && (
                      <div className="text-xs bg-amber-50 border border-amber-200 text-amber-800 px-3 py-2 rounded-xl flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>
                          Für diese Eiszeit fehlt noch eine Trainer- oder
                          Gruppenzuteilung.
                        </span>
                      </div>
                    )}

                    {assignments.length === 0 ? (
                      <p className="text-xs text-slate-400 py-1">
                        Noch keine Leistungsgruppen eingeteilt.
                      </p>
                    ) : (
                      assignments.map((asg) => {
                        const grp = data.groups.find((g) => g.id === asg.groupId);
                        const gColor = getGroupColor(grp?.color);
                        const grpSkaters = enrolled.filter(
                          (e) => e.skater.groupId === asg.groupId
                        );
                        const trainer = data.trainers.find(
                          (t) => t.id === asg.trainerId
                        );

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
                                    updateAssignment(
                                      slot.id,
                                      asg.id,
                                      'groupId',
                                      e.target.value
                                    )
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
                                        updateAssignment(
                                          slot.id,
                                          asg.id,
                                          'trainerId',
                                          e.target.value
                                        )
                                      }
                                      className={`text-xs font-semibold rounded-lg border px-2.5 py-1.5 ${
                                        !asg.trainerId
                                          ? 'border-amber-400 bg-amber-50 text-amber-900'
                                          : 'border-slate-300 bg-white text-slate-800'
                                      }`}
                                    >
                                      <option value="">-- Trainer wählen --</option>
                                      {data.trainers.map((tr) => {
                                        const st =
                                          data.availability?.[tr.id]?.[slot.id];
                                        const tag =
                                          st === 'yes'
                                            ? '✓'
                                            : st === 'maybe'
                                            ? '?'
                                            : st === 'no'
                                            ? '✗'
                                            : '';
                                        return (
                                          <option key={tr.id} value={tr.id}>
                                            {tr.name} {tag ? `(${tag})` : ''}
                                          </option>
                                        );
                                      })}
                                    </select>
                                    <button
                                      onClick={() =>
                                        removeAssignment(slot.id, asg.id)
                                      }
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

                    {/* Einzeltraining (1:1) Bereich */}
                    {(slotInds.length > 0 || isAdmin) && (
                      <div className="pt-2 border-t border-slate-100 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-rose-600" />
                            Einzeltraining (1:1) ({slotInds.length})
                          </span>
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => {
                                if (openIndSlotId === slot.id) {
                                  setOpenIndSlotId(null);
                                } else {
                                  setOpenIndSlotId(slot.id);
                                  setIndSkaterId(data.skaters[0]?.id || '');
                                  setIndTrainerId(data.trainers[0]?.id || '');
                                  setIndDurationTopic(
                                    '15 Min. Kürprogramm & Sprünge'
                                  );
                                }
                              }}
                              className="text-[11px] font-bold text-rose-700 hover:underline flex items-center gap-1 no-print"
                            >
                              <UserPlus className="w-3 h-3" />
                              {openIndSlotId === slot.id
                                ? 'Schließen'
                                : '+ 1:1 einteilen'}
                            </button>
                          )}
                        </div>

                        {isAdmin && openIndSlotId === slot.id && (
                          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 space-y-2 text-xs no-print">
                            <div className="grid grid-cols-2 gap-1.5">
                              <select
                                value={indSkaterId}
                                onChange={(e) => setIndSkaterId(e.target.value)}
                                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5"
                              >
                                {data.skaters.map((s) => (
                                  <option key={s.id} value={s.id}>
                                    {s.name}
                                  </option>
                                ))}
                              </select>
                              <select
                                value={indTrainerId}
                                onChange={(e) => setIndTrainerId(e.target.value)}
                                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5"
                              >
                                {data.trainers.map((t) => (
                                  <option key={t.id} value={t.id}>
                                    {t.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="flex gap-1.5">
                              <input
                                type="text"
                                value={indDurationTopic}
                                onChange={(e) =>
                                  setIndDurationTopic(e.target.value)
                                }
                                placeholder="Dauer & Schwerpunkt..."
                                className="flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5"
                              />
                              <button
                                type="button"
                                onClick={() => addIndividualTraining(slot.id)}
                                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold"
                              >
                                OK
                              </button>
                            </div>
                          </div>
                        )}

                        {slotInds.map((ind) => {
                          const sk = data.skaters.find(
                            (s) => s.id === ind.skaterId
                          );
                          const tr = data.trainers.find(
                            (t) => t.id === ind.trainerId
                          );
                          return (
                            <div
                              key={ind.id}
                              className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200 flex items-center justify-between gap-2 text-xs"
                            >
                              <div>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-900 border border-rose-300">
                                    Einzeltraining • 1:1
                                  </span>
                                  <span className="font-bold text-slate-900">
                                    {sk?.name || 'Läufer'}
                                  </span>
                                  <span className="text-slate-600">
                                    mit <strong>{tr?.name || 'Trainer'}</strong>
                                  </span>
                                </div>
                                {ind.durationTopic && (
                                  <p className="text-[11px] text-slate-500 mt-0.5">
                                    {ind.durationTopic}
                                  </p>
                                )}
                              </div>
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={() => removeIndividualTraining(ind.id)}
                                  className="p-1 text-slate-400 hover:text-rose-600 no-print"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {isAdmin && !isFree && (
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 no-print">
                  <select
                    value={selectedGroupToAdd[slot.id] || data.groups[0]?.id || ''}
                    onChange={(e) =>
                      setSelectedGroupToAdd((prev) => ({
                        ...prev,
                        [slot.id]: e.target.value,
                      }))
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
   WETTKÄMPFE & VEREINSTERMINE VERWALTEN (Admin & Trainer)
   ============================================================================ */
function EventsManagementView({ data, updateData, isAdmin, showToast }) {
  const [filterType, setFilterType] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [activeTrainerId, setActiveTrainerId] = useState(
    data.trainers[0]?.id || ''
  );

  const [form, setForm] = useState({
    eventType: 'competition',
    title: '',
    startDate: addDaysISO(14),
    endDate: '',
    startTime: '09:00',
    endTime: '17:00',
    locationSelect: 'Schongau',
    customLocation: '',
    registrationDeadline: addDaysISO(5),
    categories: 'Elemente, Freiläufer, Figurenläufer, Kunstläufer, Nachwuchs',
    coachIds: [],
    targetGroupId: 'all',
    allowRsvp: true,
    description: '',
  });

  const openNewForm = (type) => {
    setEditingId(null);
    setForm({
      eventType: type,
      title: '',
      startDate: addDaysISO(14),
      endDate: '',
      startTime: type === 'competition' ? '08:30' : '14:00',
      endTime: type === 'competition' ? '17:00' : '17:30',
      locationSelect: 'Schongau',
      customLocation: '',
      registrationDeadline: addDaysISO(5),
      categories:
        type === 'competition'
          ? 'Elemente, Freiläufer, Figurenläufer, Kunstläufer, Nachwuchs'
          : 'Alle Gruppen & Vereinsmitglieder',
      coachIds: [],
      targetGroupId: 'all',
      allowRsvp: true,
      description: '',
    });
    setShowForm(true);
  };

  const startEdit = (ev) => {
    setEditingId(ev.id);
    const isKnownLoc = EVENT_LOCATIONS.includes(ev.location);
    setForm({
      eventType: ev.eventType || 'competition',
      title: ev.title || '',
      startDate: ev.startDate || addDaysISO(14),
      endDate: ev.endDate || '',
      startTime: ev.startTime || '',
      endTime: ev.endTime || '',
      locationSelect: isKnownLoc ? ev.location : '__custom__',
      customLocation: isKnownLoc ? '' : ev.location || '',
      registrationDeadline: ev.registrationDeadline || '',
      categories: ev.categories || '',
      coachIds: ev.coachIds || [],
      targetGroupId: ev.targetGroupId || 'all',
      allowRsvp: ev.allowRsvp !== false,
      description: ev.description || '',
    });
    setShowForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.startDate) return;
    const finalLocation =
      form.locationSelect === '__custom__'
        ? form.customLocation.trim() || 'Auswärts'
        : form.locationSelect;

    const payload = {
      eventType: form.eventType,
      title: form.title.trim(),
      startDate: form.startDate,
      endDate:
        form.endDate && form.endDate >= form.startDate ? form.endDate : '',
      startTime: form.startTime,
      endTime: form.endTime,
      location: finalLocation,
      registrationDeadline: form.registrationDeadline,
      categories: form.categories.trim(),
      coachIds: form.coachIds,
      targetGroupId: form.targetGroupId,
      allowRsvp: form.allowRsvp,
      description: form.description.trim(),
    };

    if (editingId) {
      updateData((prev) => ({
        ...prev,
        events: (prev.events || []).map((ev) =>
          ev.id === editingId ? { ...ev, ...payload } : ev
        ),
      }));
      showToast('Termin aktualisiert!');
    } else {
      updateData((prev) => ({
        ...prev,
        events: [...(prev.events || []), { id: `evt-${Date.now()}`, ...payload }],
      }));
      showToast('Termin veröffentlicht!');
    }
    setShowForm(false);
    setEditingId(null);
  };

  const deleteEvent = (id) => {
    updateData((prev) => ({
      ...prev,
      events: (prev.events || []).filter((ev) => ev.id !== id),
    }));
    showToast('Termin gelöscht');
  };

  const setTrainerEventRsvp = (evId, status) => {
    const tr = data.trainers.find((t) => t.id === activeTrainerId);
    if (!tr) return;
    const personKey = `tr_${tr.id}`;
    updateData((prev) => ({
      ...prev,
      eventRsvps: {
        ...(prev.eventRsvps || {}),
        [`${evId}_${personKey}`]: {
          eventId: evId,
          personKey,
          personName: `${tr.name} (Trainer)`,
          personRole: 'trainer',
          status,
          note: status === 'yes' ? 'Betreuung vor Ort' : '',
        },
      },
    }));
    showToast('Trainer-Rückmeldung gespeichert');
  };

  const copyEventWhatsApp = (ev) => {
    const isComp = ev.eventType === 'competition';
    const rsvps = Object.values(data.eventRsvps || {}).filter(
      (r) => r.eventId === ev.id
    );
    const yesList = rsvps.filter((r) => r.status === 'yes');
    const lines = [
      isComp
        ? `🏆 *${data.settings.clubName} – Wettkampf*`
        : `📅 *${data.settings.clubName} – Vereinstermin*`,
      `*${ev.title}*`,
      `🗓️ Datum: ${formatDateDE(ev.startDate)}${
        ev.endDate ? ` – ${formatDateDE(ev.endDate)}` : ''
      }`,
      `📍 Ort: ${ev.location}`,
      ev.registrationDeadline
        ? `⏰ Meldeschluss: ${formatDateDE(ev.registrationDeadline)}`
        : '',
      ev.categories ? `⛸️ ${ev.categories}` : '',
      ev.description ? `ℹ️ ${ev.description}` : '',
      `✅ Zusagen (${yesList.length}): ${
        yesList.map((r) => r.personName).join(', ') || 'Noch keine'
      }`,
    ].filter(Boolean);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines.join('\n'));
      showToast('Termin für WhatsApp kopiert!');
    }
  };

  const filteredEvents = (data.events || [])
    .filter((ev) => filterType === 'all' || ev.eventType === filterType)
    .sort((a, b) => (a.startDate || '').localeCompare(b.startDate || ''));

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Wettkämpfe &amp; Vereinstermine
          </h2>
          <p className="text-xs text-slate-500">
            Wettkämpfe inkl. Meldeschluss, Startklassen &amp; Betreuung sowie
            Vereinsveranstaltungen
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-slate-100 p-1 rounded-xl flex gap-1 text-xs font-semibold">
            <button
              onClick={() => setFilterType('all')}
              className={`px-2.5 py-1 rounded-lg ${
                filterType === 'all' ? 'bg-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Alle
            </button>
            <button
              onClick={() => setFilterType('competition')}
              className={`px-2.5 py-1 rounded-lg ${
                filterType === 'competition'
                  ? 'bg-white shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              Wettkämpfe
            </button>
            <button
              onClick={() => setFilterType('club_event')}
              className={`px-2.5 py-1 rounded-lg ${
                filterType === 'club_event'
                  ? 'bg-white shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              Vereinstermine
            </button>
          </div>

          {isAdmin && (
            <>
              <button
                onClick={() => openNewForm('competition')}
                className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5"
              >
                <Trophy className="w-4 h-4" /> + Wettkampf
              </button>
              <button
                onClick={() => openNewForm('club_event')}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> + Vereinstermin
              </button>
            </>
          )}
        </div>
      </div>

      {isAdmin && showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border-2 border-amber-300 p-5 shadow-md space-y-4 text-xs"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900">
              {editingId
                ? 'Termin bearbeiten'
                : form.eventType === 'competition'
                ? 'Neuen Wettkampf anlegen'
                : 'Neuen Vereinstermin anlegen'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold"
            >
              Schließen
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Terminart
              </label>
              <select
                value={form.eventType}
                onChange={(e) =>
                  setForm({ ...form, eventType: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
              >
                <option value="competition">Wettkampf</option>
                <option value="club_event">Vereinstermin</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">
                Titel *
              </label>
              <input
                type="text"
                required
                placeholder="z. B. Oberbayerischer Nachwuchspokal oder Schaulaufen"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Startdatum *
              </label>
              <input
                type="date"
                required
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Enddatum (optional)
              </label>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Beginn
              </label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Meldeschluss
              </label>
              <input
                type="date"
                value={form.registrationDeadline}
                onChange={(e) =>
                  setForm({ ...form, registrationDeadline: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Austragungsort
              </label>
              <select
                value={form.locationSelect}
                onChange={(e) =>
                  setForm({ ...form, locationSelect: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
              >
                {EVENT_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
                <option value="__custom__">+ Freier Auswärtsort...</option>
              </select>
              {form.locationSelect === '__custom__' && (
                <input
                  type="text"
                  required
                  placeholder="Auswärtsort eingeben..."
                  value={form.customLocation}
                  onChange={(e) =>
                    setForm({ ...form, customLocation: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 mt-1.5"
                />
              )}
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Startklassen / Teilnehmer
              </label>
              <input
                type="text"
                value={form.categories}
                onChange={(e) =>
                  setForm({ ...form, categories: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Zielgruppe
              </label>
              <select
                value={form.targetGroupId}
                onChange={(e) =>
                  setForm({ ...form, targetGroupId: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
              >
                <option value="all">Alle Gruppen &amp; Läufer</option>
                <option value="trainers_only">Nur Trainer</option>
                {data.groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    Nur {g.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Betreuende Trainer vor Ort
            </label>
            <div className="flex flex-wrap gap-1.5">
              {data.trainers.map((tr) => {
                const active = (form.coachIds || []).includes(tr.id);
                return (
                  <button
                    type="button"
                    key={tr.id}
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        coachIds: active
                          ? prev.coachIds.filter((id) => id !== tr.id)
                          : [...prev.coachIds, tr.id],
                      }))
                    }
                    className={`px-2.5 py-1 rounded-lg border font-semibold ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {active ? '✓ ' : ''}
                    {tr.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Treffpunkt &amp; Hinweise
            </label>
            <input
              type="text"
              placeholder="z. B. Treffpunkt 60 Min. vor Start, Vereinsjacke mitbringen..."
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full rounded-xl border border-slate-300 px-3 py-2"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-5 py-2 rounded-xl"
            >
              Termin speichern
            </button>
          </div>
        </form>
      )}

      {/* Trainer Selbst-Rückmeldung Leiste */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-600">
          <strong>Trainer-Rückmeldung:</strong> Wähle deinen Namen für eigene
          Zu-/Absagen:
        </span>
        <select
          value={activeTrainerId}
          onChange={(e) => setActiveTrainerId(e.target.value)}
          className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 font-bold"
        >
          {data.trainers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {filteredEvents.map((ev) => {
          const isComp = ev.eventType === 'competition';
          const rsvps = Object.values(data.eventRsvps || {}).filter(
            (r) => r.eventId === ev.id
          );
          const yesList = rsvps.filter((r) => r.status === 'yes');
          const noList = rsvps.filter((r) => r.status === 'no');
          const isExpanded = expandedId === ev.id;
          const coaches = (ev.coachIds || [])
            .map((cid) => data.trainers.find((t) => t.id === cid)?.name)
            .filter(Boolean);

          return (
            <div
              key={ev.id}
              className={`rounded-2xl border p-5 shadow-sm bg-white ${
                isComp ? 'border-amber-200' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        isComp
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-sky-100 text-sky-900'
                      }`}
                    >
                      {isComp ? 'Wettkampf' : 'Vereinstermin'}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getLocationBadge(
                        ev.location
                      )}`}
                    >
                      {ev.location}
                    </span>
                    {ev.registrationDeadline && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                        Meldeschluss: {formatDateDE(ev.registrationDeadline)}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{ev.title}</h3>
                  <p className="text-sm font-semibold text-slate-700">
                    {formatDateDE(ev.startDate)}
                    {ev.endDate ? ` – ${formatDateDE(ev.endDate)}` : ''}
                    {ev.startTime ? ` • ${ev.startTime} Uhr` : ''}
                  </p>
                  {ev.categories && (
                    <p className="text-xs text-slate-600">
                      <strong>{isComp ? 'Startklassen:' : 'Teilnehmer:'}</strong>{' '}
                      {ev.categories}
                    </p>
                  )}
                  {coaches.length > 0 && (
                    <p className="text-xs text-slate-600">
                      <strong>Betreuung:</strong> {coaches.join(', ')}
                    </p>
                  )}
                  {ev.description && (
                    <p className="text-xs text-slate-500">{ev.description}</p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-2 text-xs font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                      ✓ {yesList.length} Zusagen
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
                      ✗ {noList.length} Absagen
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <button
                      onClick={() => setTrainerEventRsvp(ev.id, 'yes')}
                      className="px-2.5 py-1 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold"
                    >
                      Trainer-Zusage
                    </button>
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold flex items-center gap-1"
                    >
                      <ClipboardList className="w-3.5 h-3.5" /> Liste (
                      {rsvps.length})
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => copyEventWhatsApp(ev)}
                      className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 font-semibold flex items-center gap-1"
                    >
                      <Copy className="w-3.5 h-3.5" /> WhatsApp
                    </button>
                    {isAdmin && (
                      <>
                        <button
                          onClick={() => startEdit(ev)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteEvent(ev.id)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 pt-3 border-t border-slate-100 grid sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-bold text-emerald-800 mb-1.5">
                      ✓ Zusagen ({yesList.length})
                    </p>
                    {yesList.length === 0 ? (
                      <p className="text-slate-400">Noch keine Zusagen.</p>
                    ) : (
                      <div className="space-y-1">
                        {yesList.map((r) => (
                          <div
                            key={r.personKey}
                            className="p-2 rounded-lg bg-emerald-50/60 border border-emerald-200 flex justify-between"
                          >
                            <span className="font-bold">{r.personName}</span>
                            {r.note && (
                              <span className="text-amber-800 font-semibold">
                                {r.note}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-rose-700 mb-1.5">
                      ✗ Absagen ({noList.length})
                    </p>
                    {noList.length === 0 ? (
                      <p className="text-slate-400">Keine Absagen.</p>
                    ) : (
                      <div className="space-y-1">
                        {noList.map((r) => (
                          <div
                            key={r.personKey}
                            className="p-2 rounded-lg bg-rose-50/60 border border-rose-200 flex justify-between"
                          >
                            <span className="font-semibold">{r.personName}</span>
                            {r.note && (
                              <span className="text-rose-700">{r.note}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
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
   TRAINER-ABSTIMMUNG
   ============================================================================ */
function TrainerVotingView({
  data,
  updateData,
  sortedSlots,
  getSkatersForSlot,
  showToast,
}) {
  const [selectedTrainerId, setSelectedTrainerId] = useState(
    data.trainers[0]?.id || ''
  );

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
            <h2 className="text-lg font-bold text-slate-900">
              Trainer-Verfügbarkeit abstimmen
            </h2>
            <p className="text-xs text-slate-500">
              Wähle deinen Namen aus und gib pro Eiszeit an, ob du Zeit hast.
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
            const currentVote =
              data.availability?.[selectedTrainerId]?.[slot.id] || '';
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
                    <span className="text-xs text-slate-500">
                      ({count} Läufer)
                    </span>
                  </div>
                  {slot.note && (
                    <p className="text-xs text-slate-500 mt-0.5">{slot.note}</p>
                  )}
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

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <h3 className="font-bold text-slate-900 mb-3">
          Gesamtübersicht aller Trainer-Rückmeldungen
        </h3>
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-2.5 pr-4 font-semibold">
                Trainingszeit &amp; Ort
              </th>
              {data.trainers.map((tr) => (
                <th
                  key={tr.id}
                  className="py-2.5 px-3 font-semibold text-center"
                >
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
   ZU-/ABSAGEN & ANWESENHEIT AUF DEM EIS
   ============================================================================ */
function AttendanceView({
  data,
  updateData,
  upcomingOccurrences,
  getSkatersForSlot,
}) {
  const [selectedOccKey, setSelectedOccKey] = useState(
    upcomingOccurrences[0]?.key || ''
  );

  const currentOcc =
    upcomingOccurrences.find((o) => o.key === selectedOccKey) ||
    upcomingOccurrences[0];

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
            <h2 className="text-lg font-bold text-slate-900">
              Zu-/Absagen &amp; Anwesenheit auf dem Eis
            </h2>
            <p className="text-xs text-slate-500">
              Wähle einen Termin der nächsten 3 Wochen, um Rückmeldungen zu sehen
              und Läufer abzuhaken.
            </p>
          </div>
          <select
            value={currentOcc.key}
            onChange={(e) => setSelectedOccKey(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-900"
          >
            {upcomingOccurrences.map((occ) => (
              <option key={occ.key} value={occ.key}>
                {getWeekdayShort(occ.dateObj.getDay())},{' '}
                {formatDateDE(occ.dateStr)} • {occ.slot.startTime}–
                {occ.slot.endTime} ({occ.slot.location})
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
              const isPresent = Boolean(
                data.attendance?.[`${currentOcc.key}_${skater.id}`]
              );
              const grp = data.groups.find((g) => g.id === skater.groupId);
              const indItems = (data.individualTrainings || []).filter(
                (i) =>
                  i.slotId === currentOcc.slot.id && i.skaterId === skater.id
              );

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
                      <span className="font-bold text-sm text-slate-900">
                        {skater.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        • {grp?.name}
                      </span>
                      {relation === 'patch' && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 border border-violet-300">
                          <Ticket className="w-3 h-3" /> Zusatzpatch
                        </span>
                      )}
                      {indItems.map((ind) => (
                        <span
                          key={ind.id}
                          className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-900 border border-rose-300"
                        >
                          <Star className="w-3 h-3 text-rose-600" />{' '}
                          Einzeltraining 1:1
                        </span>
                      ))}
                      {relation === 'free' && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          Freies Training
                        </span>
                      )}
                    </div>
                    {rsvp?.status === 'no' && rsvp.reason && (
                      <p className="text-xs text-rose-700 mt-1">
                        Grund: {rsvp.reason}
                      </p>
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
   LÄUFER & PIN-VERWALTUNG (Admin)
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
        [field]: list.includes(id)
          ? list.filter((x) => x !== id)
          : [...list, id],
      };
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const cleanPin = String(form.pin || '').trim();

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
      pin: skater.pin || '',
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
    const pinLine = skater.pin
      ? `Deine Start-PIN: ${skater.pin} (kannst du im Portal selbst ändern)`
      : `Deine persönliche PIN kannst du beim ersten Öffnen selbst festlegen.`;
    const msg = `Hallo ${skater.name}! Hier ist dein persönlicher Zugang zum Trainingsplaner des ${data.settings.clubName}:\nLink: ${baseUrl}\n${pinLine}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg);
      showToast(`WhatsApp-Einladung für ${skater.name} kopiert!`);
    }
  };

  const filteredSkaters = data.skaters
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm h-fit">
        <h2 className="text-base font-bold text-slate-900 mb-3">
          {editingId ? 'Läufer/in bearbeiten' : 'Neue/n Läufer/in anlegen'}
        </h2>
        <form onSubmit={handleSave} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Vor- und Nachname *
            </label>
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
              <label className="block font-semibold text-slate-700 mb-1">
                Leistungsgruppe
              </label>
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
              <label className="block font-semibold text-slate-700 mb-1">
                Start-PIN (leer = selbst wählen)
              </label>
              <input
                type="text"
                maxLength={6}
                placeholder="z. B. 1234"
                value={form.pin}
                onChange={(e) => setForm({ ...form, pin: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Zugewiesene Vereins-Stammzeiten
            </label>
            <div className="space-y-1.5 max-h-40 overflow-y-auto p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              {clubSlots.map((slot) => (
                <label
                  key={slot.id}
                  className="flex items-center gap-2 cursor-pointer"
                >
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

          <div>
            <label className="block font-semibold text-violet-800 mb-1">
              Zusatzpatch-Buchungen
            </label>
            <div className="space-y-1.5 max-h-32 overflow-y-auto p-2.5 rounded-xl bg-violet-50/50 border border-violet-200">
              {patchEligibleSlots.map((slot) => (
                <label
                  key={slot.id}
                  className="flex items-center gap-2 cursor-pointer"
                >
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

          {freeSlots.length > 0 && (
            <div>
              <label className="block font-semibold text-emerald-800 mb-1">
                Freies Training (Selbstzahler)
              </label>
              <div className="space-y-1.5 p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-200">
                {freeSlots.map((slot) => (
                  <label
                    key={slot.id}
                    className="flex items-center gap-2 cursor-pointer"
                  >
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
            <label className="block font-semibold text-slate-700 mb-1">
              Notiz (optional)
            </label>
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
                    <span className="font-bold text-sm text-slate-900">
                      {sk.name}
                    </span>
                    {grp && (
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${gColor.bg} ${gColor.text} ${gColor.border}`}
                      >
                        {grp.name}
                      </span>
                    )}
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                      PIN: {sk.pin || 'Wird selbst festgelegt'}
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
                          + Zusatzpatch: {getWeekdayShort(sl.dayOfWeek)}{' '}
                          {sl.startTime} ({sl.location})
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
   ZEITEN, ORTE, GRUPPEN, TRAINER & ROLLEN-LINKS VERWALTEN (Admin)
   ============================================================================ */
function ManageSettingsView({ data, updateData, sortedSlots, showToast }) {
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
          s.id === editingSlotId
            ? { ...s, ...slotForm, dayOfWeek: Number(slotForm.dayOfWeek) }
            : s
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
          g.id === editingGroupId
            ? { ...g, ...groupForm, maxSize: Number(groupForm.maxSize) }
            : g
        ),
      }));
      setEditingGroupId(null);
      showToast('Leistungsgruppe aktualisiert');
    } else {
      updateData((prev) => ({
        ...prev,
        groups: [
          ...prev.groups,
          {
            ...groupForm,
            maxSize: Number(groupForm.maxSize),
            id: `grp-${Date.now()}`,
          },
        ],
      }));
      showToast('Leistungsgruppe angelegt');
    }
    setGroupForm(emptyGroupForm);
  };

  const emptyTrainerForm = {
    name: '',
    role: 'trainer',
    qualification: '',
    preferredGroupIds: [],
  };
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
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url);
      showToast(`${label}-Link kopiert!`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-sky-200 p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Share2 className="w-4 h-4 text-sky-600" /> Links für WhatsApp-Gruppen &amp; Zugangsschutz
        </h2>
        <p className="text-xs text-slate-600 mt-1 mb-4">
          Teile in euren WhatsApp-Gruppen jeweils den passenden Rollen-Link.
          Läufer loggen sich immer mit ihrer persönlichen PIN ein (und können
          diese selbst ändern).
        </p>

        <div className="grid md:grid-cols-3 gap-3 mb-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-xs text-slate-900">
              1. Läufer &amp; Eltern
            </div>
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
            <div className="font-bold text-xs text-slate-900">
              2. Nur Trainer
            </div>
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
            <div className="font-bold text-xs text-slate-900">
              3. Admin-Trainer
            </div>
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

      {/* Trainingszeiten & Eisstadien */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-3">
          Trainingszeiten &amp; Eisstadien verwalten
        </h2>

        <form
          onSubmit={handleSaveSlot}
          className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs mb-4"
        >
          <div className="grid sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Trainingsart
              </label>
              <select
                value={slotForm.type}
                onChange={(e) =>
                  setSlotForm({ ...slotForm, type: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              >
                <option value="club">Vereinstraining (mit Trainer)</option>
                <option value="patch">Offenes Patch-Eis (Zusatzpatch)</option>
                <option value="free">
                  Freies Training (Selbstzahler, kein Trainer)
                </option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Standort / Eisstadion
              </label>
              <select
                value={slotForm.location}
                onChange={(e) =>
                  setSlotForm({ ...slotForm, location: e.target.value })
                }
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
              <label className="block font-semibold text-slate-700 mb-1">
                Rhythmus
              </label>
              <select
                value={slotForm.scheduleType}
                onChange={(e) =>
                  setSlotForm({ ...slotForm, scheduleType: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              >
                <option value="weekly">Wöchentlich</option>
                <option value="single">Einzeltermin (konkretes Datum)</option>
              </select>
            </div>

            {slotForm.scheduleType === 'weekly' ? (
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Wochentag
                </label>
                <select
                  value={slotForm.dayOfWeek}
                  onChange={(e) =>
                    setSlotForm({
                      ...slotForm,
                      dayOfWeek: Number(e.target.value),
                    })
                  }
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
                <label className="block font-semibold text-slate-700 mb-1">
                  Datum
                </label>
                <input
                  type="date"
                  value={slotForm.specificDate}
                  onChange={(e) =>
                    setSlotForm({ ...slotForm, specificDate: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
                />
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Startzeit
              </label>
              <input
                type="time"
                value={slotForm.startTime}
                onChange={(e) =>
                  setSlotForm({ ...slotForm, startTime: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Endzeit
              </label>
              <input
                type="time"
                value={slotForm.endTime}
                onChange={(e) =>
                  setSlotForm({ ...slotForm, endTime: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Hinweis / Eisbahn
              </label>
              <input
                type="text"
                placeholder="z. B. Eisbahn 1 oder Selbstzahler"
                value={slotForm.note}
                onChange={(e) =>
                  setSlotForm({ ...slotForm, note: e.target.value })
                }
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
                onChange={(e) =>
                  setSlotForm({
                    ...slotForm,
                    allowPatchBooking: e.target.checked,
                  })
                }
                className="rounded text-violet-600"
              />
              <span className="text-slate-700 font-medium">
                Auch für andere Läufer als <strong>Zusatzpatch</strong> buchbar
                freigeben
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
                {slot.note && (
                  <span className="text-slate-500">({slot.note})</span>
                )}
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
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-3">
            Leistungsgruppen ({data.groups.length})
          </h2>
          <form
            onSubmit={handleSaveGroup}
            className="space-y-2.5 text-xs mb-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200"
          >
            <input
              type="text"
              required
              placeholder="Gruppenname (z. B. 7. Aufbau Kür)"
              value={groupForm.name}
              onChange={(e) =>
                setGroupForm({ ...groupForm, name: e.target.value })
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={groupForm.color}
                onChange={(e) =>
                  setGroupForm({ ...groupForm, color: e.target.value })
                }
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
                onChange={(e) =>
                  setGroupForm({ ...groupForm, maxSize: e.target.value })
                }
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2"
              />
            </div>
            <input
              type="text"
              placeholder="Kurzbeschreibung / Niveau"
              value={groupForm.description}
              onChange={(e) =>
                setGroupForm({ ...groupForm, description: e.target.value })
              }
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
                    <span
                      className={`font-bold px-2 py-0.5 rounded-full border ${c.bg} ${c.text} ${c.border}`}
                    >
                      {grp.name}
                    </span>
                    {grp.description && (
                      <p className="text-slate-500 mt-1">{grp.description}</p>
                    )}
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

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-3">
            Trainer &amp; Rechte ({data.trainers.length})
          </h2>
          <form
            onSubmit={handleSaveTrainer}
            className="space-y-2.5 text-xs mb-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200"
          >
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="Name (z. B. Laura B.)"
                value={trainerForm.name}
                onChange={(e) =>
                  setTrainerForm({ ...trainerForm, name: e.target.value })
                }
                className="rounded-xl border border-slate-300 bg-white px-3 py-2"
              />
              <select
                value={trainerForm.role}
                onChange={(e) =>
                  setTrainerForm({ ...trainerForm, role: e.target.value })
                }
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
              onChange={(e) =>
                setTrainerForm({
                  ...trainerForm,
                  qualification: e.target.value,
                })
              }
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
                  {tr.qualification && (
                    <p className="text-slate-500 mt-0.5">{tr.qualification}</p>
                  )}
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

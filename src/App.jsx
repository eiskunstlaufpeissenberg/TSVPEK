// ... existing code ...
  RefreshCw,
  Search,
  Trophy,
  Star,
  UserPlus,
  ClipboardList,
} from 'lucide-react';

// ============================================================================
// FIREBASE INITIALISIERUNG
// ============================================================================
// ... existing code ...
const DEFAULT_LOCATIONS = [
  'Schongau',
  'Peiting',
  'Peißenberg (in Planung)',
  'Füssen',
  'Pfronten',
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

const getLocationBadgeStyle = (loc) => {
  const l = (loc || '').toLowerCase();
  if (l.includes('schongau'))
    return 'bg-sky-100 text-sky-900 border-sky-200';
  if (l.includes('peiting'))
    return 'bg-indigo-100 text-indigo-900 border-indigo-200';
  if (l.includes('peißenberg') || l.includes('peissenberg'))
    return 'bg-rose-100 text-rose-900 border-rose-200';
  if (l.includes('füssen') || l.includes('fuessen'))
    return 'bg-teal-100 text-teal-900 border-teal-200';
  if (l.includes('pfronten'))
    return 'bg-amber-100 text-amber-900 border-amber-200';
  if (l.includes('oberstdorf'))
    return 'bg-cyan-100 text-cyan-900 border-cyan-200';
  if (l.includes('garmisch'))
    return 'bg-emerald-100 text-emerald-900 border-emerald-200';
  return 'bg-slate-100 text-slate-800 border-slate-200';
};

const GROUP_COLORS = {
  sky: {
    name: 'Eisblau',
    badge: 'bg-sky-100 text-sky-800 border-sky-200',
    dot: 'bg-sky-500',
    border: 'border-l-sky-500',
  },
  emerald: {
    name: 'Smaragd',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-500',
    border: 'border-l-emerald-500',
  },
  indigo: {
    name: 'Königsblau',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    dot: 'bg-indigo-500',
    border: 'border-l-indigo-500',
  },
  purple: {
    name: 'Violett',
    badge: 'bg-purple-100 text-purple-800 border-purple-200',
    dot: 'bg-purple-500',
    border: 'border-l-purple-500',
  },
  amber: {
    name: 'Gold',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
    border: 'border-l-amber-500',
  },
  rose: {
    name: 'TSV Rot',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    dot: 'bg-[#C8102E]',
    border: 'border-l-[#C8102E]',
  },
  teal: {
    name: 'Türkis',
    badge: 'bg-teal-100 text-teal-800 border-teal-200',
    dot: 'bg-teal-500',
    border: 'border-l-teal-500',
  },
  orange: {
    name: 'Koralle',
    badge: 'bg-orange-100 text-orange-800 border-orange-200',
    dot: 'bg-orange-500',
    border: 'border-l-orange-500',
  },
  pink: {
    name: 'Magenta',
    badge: 'bg-pink-100 text-pink-800 border-pink-200',
    dot: 'bg-pink-500',
    border: 'border-l-pink-500',
  },
  cyan: {
    name: 'Gletscher',
    badge: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    dot: 'bg-cyan-500',
    border: 'border-l-cyan-500',
  },
};

const AVAILABILITY_STATUS = {
// ... existing code ...
const getNextDateForDayOfWeek = (targetDow) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const currentDow = (today.getDay() + 6) % 7;
  const diff = (targetDow - currentDow + 7) % 7;
  const target = new Date(today);
  target.setDate(today.getDate() + diff);
  return formatISODate(target);
};

const addDaysISO = (days) => {
  const dt = new Date();
  dt.setHours(0, 0, 0, 0);
  dt.setDate(dt.getDate() + days);
  return formatISODate(dt);
};

// Erzeugt alle konkreten Termine der nächsten N Tage für alle wöchentlichen Slots & Einzeltermine
const buildUpcomingSessions = (slots, daysAhead = 21) => {
// ... existing code ...
  const groups = [
    {
      id: 'grp_bambini',
      name: '1. Bambini & Eislaufschule',
      color: 'sky',
      description: 'Erste Schritte auf dem Eis, Gleichgewicht & Bremsen',
      maxSize: 10,
    },
    {
      id: 'grp_eissternchen',
      name: '2. Eissternchen Basis',
      color: 'cyan',
      description: 'Vorwärts-/Rückwärtslaufen, Bögen & erste Dreier',
      maxSize: 9,
    },
    {
      id: 'grp_freilaeufer',
      name: '3. Freiläufer Bronze / Silber',
      color: 'emerald',
      description: 'Übersetzen, Standpirouette & erste Einfachsprünge',
      maxSize: 8,
    },
    {
      id: 'grp_figuren',
      name: '4. Figurenläufer & Kunstläufer',
      color: 'teal',
      description: 'Salchow, Toeloop, Rittberger, Sitz- & Waagepirouette',
      maxSize: 8,
    },
    {
      id: 'grp_kuer',
      name: '5. Kürklasse & Nachwuchs',
      color: 'indigo',
      description: 'Flip, Lutz, Axel, Kombinationspirouetten & Kür',
      maxSize: 7,
    },
    {
      id: 'grp_wettkampf',
      name: '6. Wettkampf & Leistungsgruppe',
      color: 'rose',
      description: 'Doppelsprünge, Meisterschaftsprogramme & Kadertraining',
      maxSize: 6,
    },
  ];

  const trainers = [
    {
      id: 'tr_anna',
      name: 'Anna Weber',
      role: 'admin',
      note: 'Abteilungsleitung / C-Lizenz',
      preferredGroupIds: ['grp_wettkampf', 'grp_kuer'],
    },
    {
      id: 'tr_lukas',
      name: 'Lukas Huber',
      role: 'trainer',
      note: 'Trainer Freiläufer & Figurenläufer',
      preferredGroupIds: ['grp_freilaeufer', 'grp_figuren'],
    },
    {
      id: 'tr_sarah',
      name: 'Sarah Meier',
      role: 'trainer',
      note: 'Bambini & Eissternchen',
      preferredGroupIds: ['grp_bambini', 'grp_eissternchen'],
    },
    {
      id: 'tr_julia',
      name: 'Julia König',
      role: 'trainer',
      note: 'Co-Trainerin & Pirouetten',
      preferredGroupIds: ['grp_figuren', 'grp_kuer'],
    },
  ];

  const skaters = [
    {
      id: 'sk_1',
      name: 'Mia Lindner',
      pin: '1122',
      groupId: 'grp_bambini',
      slotIds: ['slot_di_14_schongau', 'slot_sa_1130_schongau'],
      note: '',
    },
    {
      id: 'sk_2',
      name: 'Emma Bauer',
      pin: '2233',
      groupId: 'grp_eissternchen',
      slotIds: ['slot_do_14_peiting', 'slot_sa_1130_schongau'],
      note: '',
    },
    {
      id: 'sk_3',
      name: 'Hannah Wagner',
      pin: '3344',
      groupId: 'grp_freilaeufer',
      slotIds: ['slot_di_14_schongau', 'slot_do_14_peiting'],
      note: '',
    },
    {
      id: 'sk_4',
      name: 'Sophie Becker',
      pin: '4455',
      groupId: 'grp_figuren',
      slotIds: ['slot_di_14_schongau', 'slot_sa_1130_schongau'],
      note: 'Fährt oft nach Füssen',
    },
    {
      id: 'sk_5',
      name: 'Elena Richter',
      pin: '5566',
      groupId: 'grp_kuer',
      slotIds: [
        'slot_di_14_schongau',
        'slot_do_15_peiting',
        'slot_sa_1130_schongau',
      ],
      note: 'Nachwuchskader',
    },
    {
      id: 'sk_6',
      name: 'Amelie Klein',
      pin: '6677',
      groupId: 'grp_wettkampf',
      slotIds: ['slot_do_15_peiting', 'slot_sa_1130_schongau'],
      note: 'Kader',
    },
  ];

  const availability = [
    { trainerId: 'tr_anna', slotId: 'slot_di_14_schongau', status: 'available' },
    { trainerId: 'tr_anna', slotId: 'slot_do_14_peiting', status: 'unavailable' },
    { trainerId: 'tr_anna', slotId: 'slot_do_15_peiting', status: 'available' },
    { trainerId: 'tr_anna', slotId: 'slot_sa_1130_schongau', status: 'available' },
    { trainerId: 'tr_anna', slotId: 'slot_fr_16_schongau_patch', status: 'available' },

    { trainerId: 'tr_lukas', slotId: 'slot_di_14_schongau', status: 'available' },
    { trainerId: 'tr_lukas', slotId: 'slot_do_14_peiting', status: 'available' },
    { trainerId: 'tr_lukas', slotId: 'slot_do_15_peiting', status: 'available' },
    { trainerId: 'tr_lukas', slotId: 'slot_sa_1130_schongau', status: 'available' },
    { trainerId: 'tr_lukas', slotId: 'slot_fr_16_schongau_patch', status: 'if_needed' },

    { trainerId: 'tr_sarah', slotId: 'slot_di_14_schongau', status: 'available' },
    { trainerId: 'tr_sarah', slotId: 'slot_do_14_peiting', status: 'available' },
    { trainerId: 'tr_sarah', slotId: 'slot_do_15_peiting', status: 'if_needed' },
    { trainerId: 'tr_sarah', slotId: 'slot_sa_1130_schongau', status: 'available' },
    { trainerId: 'tr_sarah', slotId: 'slot_fr_16_schongau_patch', status: 'unavailable' },

    { trainerId: 'tr_julia', slotId: 'slot_di_14_schongau', status: 'if_needed' },
    { trainerId: 'tr_julia', slotId: 'slot_do_14_peiting', status: 'available' },
    { trainerId: 'tr_julia', slotId: 'slot_do_15_peiting', status: 'available' },
    { trainerId: 'tr_julia', slotId: 'slot_sa_1130_schongau', status: 'available' },
    { trainerId: 'tr_julia', slotId: 'slot_fr_16_schongau_patch', status: 'available' },
  ];

  // Beispiel-Einzeltraining (1:1)
  const initialIndividualTrainings = [
    {
      id: 'ind_1',
      slotId: 'slot_do_15_peiting',
      skaterId: 'sk_6',
      trainerId: 'tr_anna',
      durationTopic: '20 Min. Kürprogramm & Doppelsalchow',
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'ind_2',
      slotId: 'slot_sa_1130_schongau',
      skaterId: 'sk_5',
      trainerId: 'tr_julia',
      durationTopic: '15 Min. Axel & Kombinationspirouette',
      updatedAt: new Date().toISOString(),
    },
  ];

  // Beispiel-Wettkämpfe & Vereinstermine
  const initialEvents = [
    {
      id: 'evt_comp_1',
      eventType: 'competition', // 'competition' | 'club_event'
      title: 'Oberbayerischer Nachwuchspokal',
      startDate: addDaysISO(18),
      endDate: addDaysISO(19),
      startTime: '08:30',
      endTime: '17:00',
      location: 'Oberstdorf',
      registrationDeadline: addDaysISO(7),
      categories: 'Elemente, Freiläufer, Figurenläufer, Kunstläufer, Nachwuchs',
      coachIds: ['tr_anna', 'tr_lukas'],
      targetGroupId: 'all',
      allowRsvp: true,
      description:
        'Treffpunkt 60 Min. vor dem jeweiligen Einlaufen an der Eishalle 1. Vereinsjacke mitbringen!',
    },
    {
      id: 'evt_comp_2',
      eventType: 'competition',
      title: 'Lech-Ammersee-Kürwettbewerb',
      startDate: addDaysISO(34),
      endDate: '',
      startTime: '09:00',
      endTime: '16:30',
      location: 'Schongau',
      registrationDeadline: addDaysISO(16),
      categories: 'Eissternchen, Freiläufer Bronze/Silber, Kürklasse',
      coachIds: ['tr_anna', 'tr_sarah', 'tr_julia'],
      targetGroupId: 'all',
      allowRsvp: true,
      description:
        'Heimwettbewerb im Eisstadion Schongau. Bitte Startklasse bei der Zusage angeben.',
    },
    {
      id: 'evt_club_1',
      eventType: 'club_event',
      title: 'Großes Vereins-Schaulaufen & Prüfungstag',
      startDate: addDaysISO(26),
      endDate: '',
      startTime: '14:00',
      endTime: '17:30',
      location: 'Peiting',
      registrationDeadline: addDaysISO(12),
      categories: 'Alle Gruppen & Vereinsmitglieder',
      coachIds: ['tr_anna', 'tr_lukas', 'tr_sarah', 'tr_julia'],
      targetGroupId: 'all',
      allowRsvp: true,
      description:
        'Abnahme der Eissternchen- & Freiläuferprüfungen, anschließend gemeinsames Schaulaufen für Eltern und Freunde.',
    },
  ];

  // Beispiel-Buchungen: 2 Zusatzpatches + 1 Freies Training
// ... existing code ...
  return {
    slots,
    groups,
    trainers,
    skaters,
    availability,
    initialRsvps,
    initialIndividualTrainings,
    initialEvents,
  };
};

const seedInitialData = async () => {
  if (!db) return;
  try {
    const configRef = getPublicDoc('meta', 'config_v4');
    const configSnap = await getDoc(configRef);
    if (configSnap.exists() && configSnap.data()?.seeded) {
      return;
    }

    const {
      slots,
      groups,
      trainers,
      skaters,
      availability,
      initialRsvps,
      initialIndividualTrainings,
      initialEvents,
    } = buildDefaultDataset();
    const batch = writeBatch(db);

    slots.forEach((s) => batch.set(getPublicDoc('slots', s.id), s));
    groups.forEach((g) => batch.set(getPublicDoc('groups', g.id), g));
    trainers.forEach((t) => batch.set(getPublicDoc('trainers', t.id), t));
    skaters.forEach((sk) => batch.set(getPublicDoc('skaters', sk.id), sk));
    availability.forEach((av) =>
      batch.set(getPublicDoc('availability', `${av.trainerId}_${av.slotId}`), av)
    );
    initialRsvps.forEach((rv) =>
      batch.set(
        getPublicDoc('rsvps', `${rv.skaterId}_${rv.slotId}_${rv.dateISO}`),
        rv
      )
    );
    initialIndividualTrainings.forEach((ind) =>
      batch.set(getPublicDoc('individualTrainings', ind.id), ind)
    );
    initialEvents.forEach((ev) =>
      batch.set(getPublicDoc('events', ev.id), ev)
    );

    batch.set(configRef, {
      seeded: true,
      trainerPin: '',
      adminPin: '',
      createdAt: new Date().toISOString(),
    });

    await batch.commit();
  } catch (err) {
    console.error('Fehler beim Initialisieren der Startdaten:', err);
  }
};
// ... existing code ...
  // Daten-State
  const [slots, setSlots] = useState([]);
  const [groups, setGroups] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [skaters, setSkaters] = useState([]);
  const [availability, setAvailability] = useState({});
  const [schedule, setSchedule] = useState({});
  const [rsvps, setRsvps] = useState({}); // key: `${skaterId}_${slotId}_${dateISO}`
  const [individualTrainings, setIndividualTrainings] = useState([]);
  const [events, setEvents] = useState([]);
  const [eventRsvps, setEventRsvps] = useState({}); // key: `${eventId}_${personKey}`
  const [metaConfig, setMetaConfig] = useState({ trainerPin: '', adminPin: '' });

  // UI Feedback
// ... existing code ...
      const rsvpMap = {};
      defaults.initialRsvps.forEach((rv) => {
        rsvpMap[`${rv.skaterId}_${rv.slotId}_${rv.dateISO}`] = rv;
      });
      setRsvps(rsvpMap);
      setIndividualTrainings(defaults.initialIndividualTrainings || []);
      setEvents(defaults.initialEvents || []);
      setUser({ uid: 'offline-demo-user' });
      setLoading(false);
      return;
    }

    const initAuth = async () => {
// ... existing code ...
    const unsubMeta = onSnapshot(
      getPublicDoc('meta', 'config_v4'),
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          setMetaConfig({
            trainerPin: d.trainerPin || '',
            adminPin: d.adminPin || '',
          });
        }
      },
      handleSnapshotError('meta')
    );

    const unsubSlots = onSnapshot(
// ... existing code ...
    const unsubRsvps = onSnapshot(
      getPublicCol('rsvps'),
      (snap) => {
        const map = {};
        snap.docs.forEach((d) => {
          const data = d.data();
          map[`${data.skaterId}_${data.slotId}_${data.dateISO}`] = {
            id: d.id,
            ...data,
          };
        });
        setRsvps(map);
      },
      handleSnapshotError('rsvps')
    );

    const unsubIndividual = onSnapshot(
      getPublicCol('individualTrainings'),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => (a.updatedAt || '').localeCompare(b.updatedAt || ''));
        setIndividualTrainings(list);
      },
      handleSnapshotError('individualTrainings')
    );

    const unsubEvents = onSnapshot(
      getPublicCol('events'),
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => (a.startDate || '').localeCompare(b.startDate || ''));
        setEvents(list);
      },
      handleSnapshotError('events')
    );

    const unsubEventRsvps = onSnapshot(
      getPublicCol('eventRsvps'),
      (snap) => {
        const map = {};
        snap.docs.forEach((d) => {
          const data = d.data();
          map[`${data.eventId}_${data.personKey}`] = { id: d.id, ...data };
        });
        setEventRsvps(map);
      },
      handleSnapshotError('eventRsvps')
    );

    return () => {
      mounted = false;
      unsubMeta();
      unsubSlots();
      unsubGroups();
      unsubTrainers();
      unsubSkaters();
      unsubAvailability();
      unsubSchedule();
      unsubRsvps();
      unsubIndividual();
      unsubEvents();
      unsubEventRsvps();
    };
  }, [user]);

  const upcomingSessions = useMemo(() => buildUpcomingSessions(slots, 21), [slots]);
// ... existing code ...
  // --------------------------------------------------------------------------
  // AUTOMATISCHE TRAININGSPLAN-GENERIERUNG (1:1 TRAINER-GRUPPEN-AUFTEILUNG)
  // --------------------------------------------------------------------------
  const generateSchedule = async () => {
    if (!user) return;
    try {
      const batch = db ? writeBatch(db) : null;
      const nextSchedule = { ...schedule };

      const trainerLoad = {};
      trainers.forEach((t) => {
        trainerLoad[t.id] = 0;
      });

      let assignedCount = 0;
      let warningCount = 0;

      // Alle geführten Trainings (Vereinstraining & Patch-Eis)
      const guidedSlots = slots.filter(
        (s) => (s.trainingType || 'club') !== 'free'
      );

      for (const slot of guidedSlots) {
        const activeGroupIds = new Set();

        // Reguläre Stammzeit-Läufer
        skaters.forEach((sk) => {
          if (sk.slotIds?.includes(slot.id) && sk.groupId) {
            activeGroupIds.add(sk.groupId);
          }
        });

        // Läufer mit Zusatzpatch-Buchung in diesem Slot
        Object.values(rsvps).forEach((rv) => {
          if (
            rv.slotId === slot.id &&
            rv.status === 'yes' &&
            rv.bookingType === 'patch'
          ) {
            const sk = skaters.find((s) => s.id === rv.skaterId);
            if (sk?.groupId) activeGroupIds.add(sk.groupId);
          }
        });

        // Gruppen priorisieren: zuerst Gruppen, für die ein spezialisierter Trainer verfügbar ist
        const activeGroups = groups
          .filter((g) => activeGroupIds.has(g.id))
          .sort((a, b) => {
            const aSpec = trainers.filter(
              (t) =>
                (t.preferredGroupIds || []).includes(a.id) &&
                ['available', 'if_needed'].includes(
                  availability[`${t.id}_${slot.id}`] || 'unavailable'
                )
            ).length;
            const bSpec = trainers.filter(
              (t) =>
                (t.preferredGroupIds || []).includes(b.id) &&
                ['available', 'if_needed'].includes(
                  availability[`${t.id}_${slot.id}`] || 'unavailable'
                )
            ).length;
            if (aSpec !== bSpec) return aSpec - bSpec;
            return (a.name || '').localeCompare(b.name || '');
          });

        // Strikte 1:1-Zuordnung pro Eiszeit: Jeder Trainer übernimmt maximal 1 Gruppe pro Slot
        const usedTrainersInSlot = new Set();

        for (const group of activeGroups) {
          const candidates = trainers
            .filter((t) => !usedTrainersInSlot.has(t.id))
            .map((t) => {
              const avStatus = availability[`${t.id}_${slot.id}`] || 'unavailable';
              const isPreferred = (t.preferredGroupIds || []).includes(group.id);
              return {
                trainer: t,
                avStatus,
                isPreferred,
                load: trainerLoad[t.id] || 0,
              };
            })
            .filter((c) => c.avStatus === 'available' || c.avStatus === 'if_needed');

          candidates.sort((a, b) => {
            if (a.avStatus !== b.avStatus) {
              return a.avStatus === 'available' ? -1 : 1;
            }
            const scoreA = a.load - (a.isPreferred ? 1.2 : 0);
            const scoreB = b.load - (b.isPreferred ? 1.2 : 0);
            if (scoreA !== scoreB) return scoreA - scoreB;
            return a.trainer.name.localeCompare(b.trainer.name);
          });

          const key = `${slot.id}_${group.id}`;
          let payload;
          if (candidates.length > 0) {
            const chosen = candidates[0];
            usedTrainersInSlot.add(chosen.trainer.id);
            trainerLoad[chosen.trainer.id] = (trainerLoad[chosen.trainer.id] || 0) + 1;
            assignedCount++;
            if (chosen.avStatus === 'if_needed') warningCount++;

            payload = {
              slotId: slot.id,
              groupId: group.id,
              trainerId: chosen.trainer.id,
              status: chosen.avStatus === 'available' ? 'assigned' : 'if_needed',
              updatedAt: new Date().toISOString(),
            };
          } else {
            warningCount++;
            payload = {
              slotId: slot.id,
              groupId: group.id,
              trainerId: null,
              status: 'unassigned',
              updatedAt: new Date().toISOString(),
            };
          }

          nextSchedule[key] = payload;
          if (batch && db) {
            batch.set(getPublicDoc('schedule', key), payload);
          }
        }
      }

      if (batch) {
        await batch.commit();
      } else {
        setSchedule(nextSchedule);
      }

      if (warningCount > 0) {
        showToast(
          `Trainingsplan erstellt (${assignedCount} 1:1-Zuteilungen, ${warningCount} Gruppen ohne eigenen Trainer).`,
          'warning'
        );
      } else {
        showToast(
          `Trainingsplan optimal erstellt (${assignedCount} Gruppen, jeder Trainer hat eine eigene Gruppe)!`,
          'success'
        );
      }
    } catch (err) {
      console.error('Fehler bei der Plan-Generierung:', err);
      showToast('Fehler beim Erstellen des Trainingsplans.', 'error');
    }
  };
// ... existing code ...
      showToast('Check-in fehlgeschlagen.', 'error');
    }
  };

  // Einzeltraining (1:1) hinzufügen & löschen
  const handleAddIndividualTraining = async ({
    slotId,
    skaterId,
    trainerId,
    durationTopic,
  }) => {
    if (!user || role !== 'admin' || !slotId || !skaterId || !trainerId) return;
    const payload = {
      slotId,
      skaterId,
      trainerId,
      durationTopic: (durationTopic || '').trim() || '15 Min. Einzeltraining',
      updatedAt: new Date().toISOString(),
    };
    try {
      if (db) {
        await addDoc(getPublicCol('individualTrainings'), payload);
      } else {
        setIndividualTrainings((prev) => [
          ...prev,
          { id: `ind_${Date.now()}`, ...payload },
        ]);
      }
      showToast('Einzeltraining (1:1) hinzugefügt!');
    } catch (err) {
      console.error('Fehler beim Anlegen des Einzeltrainings:', err);
      showToast('Einzeltraining konnte nicht gespeichert werden.', 'error');
    }
  };

  const handleDeleteIndividualTraining = async (indId) => {
    if (!user || role !== 'admin' || !indId) return;
    try {
      if (db) {
        await deleteDoc(getPublicDoc('individualTrainings', indId));
      } else {
        setIndividualTrainings((prev) => prev.filter((x) => x.id !== indId));
      }
      showToast('Einzeltraining entfernt.');
    } catch (err) {
      showToast('Löschen fehlgeschlagen.', 'error');
    }
  };

  // Rückmeldung zu Wettkampf oder Vereinstermin speichern
  const handleSetEventRsvp = async (
    eventId,
    personKey,
    personName,
    personRole,
    status,
    note = ''
  ) => {
    if (!user || !eventId || !personKey) return;
    const docId = `${eventId}_${personKey}`;
    const payload = {
      eventId,
      personKey,
      personName,
      personRole, // 'skater' | 'trainer'
      status, // 'yes' | 'no'
      note: (note || '').trim(),
      updatedAt: new Date().toISOString(),
    };
    try {
      if (db) {
        await setDoc(getPublicDoc('eventRsvps', docId), payload);
      } else {
        setEventRsvps((prev) => ({ ...prev, [docId]: payload }));
      }
      showToast(
        status === 'yes'
          ? 'Zusage für Termin gespeichert!'
          : 'Absage für Termin vermerkt.',
        status === 'yes' ? 'success' : 'warning'
      );
    } catch (err) {
      console.error('Event-RSVP Fehler:', err);
      showToast('Rückmeldung konnte nicht gespeichert werden.', 'error');
    }
  };

  // Persönliche Läufer-PIN durch den Läufer selbst festlegen / ändern
  const handleUpdateSkaterPin = async (skaterId, newPin) => {
    if (!user || !skaterId) return false;
    const cleanPin = String(newPin || '').trim();
    if (!/^\d{4,6}$/.test(cleanPin)) {
      showToast('Bitte gib eine 4- bis 6-stellige Zahlen-PIN ein.', 'error');
      return false;
    }
    try {
      if (db) {
        await updateDoc(getPublicDoc('skaters', skaterId), {
          pin: cleanPin,
          pinUpdatedAt: new Date().toISOString(),
        });
      } else {
        setSkaters((prev) =>
          prev.map((s) => (s.id === skaterId ? { ...s, pin: cleanPin } : s))
        );
      }
      showToast('Deine persönliche PIN wurde erfolgreich gespeichert!', 'success');
      return true;
    } catch (err) {
      console.error('Fehler beim Speichern der PIN:', err);
      showToast('PIN konnte nicht gespeichert werden.', 'error');
      return false;
    }
  };

  // Zähler für anstehende Wettkämpfe & Vereinstermine
  const upcomingEventsCount = useMemo(() => {
    const todayISO = formatISODate(new Date());
    return events.filter((ev) => (ev.endDate || ev.startDate || '') >= todayISO)
      .length;
  }, [events]);

  // --------------------------------------------------------------------------
  // RENDERING
  // --------------------------------------------------------------------------
// ... existing code ...
  // Navigation: Läufer sehen bei ?rolle=laeufer ausschließlich ihr geschütztes Portal
  const navTabs =
    role === 'skater'
      ? isLockedToSkaterLink
        ? []
        : [
            { id: 'my_training', label: 'Mein Training (PIN-Portal)', icon: KeyRound },
            { id: 'schedule', label: 'Gesamt-Wochenplan (Vorschau)', icon: Calendar },
          ]
      : role === 'trainer'
      ? [
          { id: 'schedule', label: 'Trainingsplan', icon: Calendar },
          {
            id: 'events',
            label: 'Termine & Wettkämpfe',
            icon: Trophy,
            badgeCount: upcomingEventsCount,
          },
          { id: 'attendance', label: 'Anwesenheit & Zu-/Absagen', icon: CheckSquare },
          { id: 'voting', label: 'Meine Abstimmung', icon: UserCheck },
          { id: 'skaters', label: 'Läuferübersicht', icon: Users },
        ]
      : [
          { id: 'schedule', label: 'Trainingsplan', icon: Calendar },
          {
            id: 'events',
            label: 'Termine & Wettkämpfe',
            icon: Trophy,
            badgeCount: upcomingEventsCount,
          },
          { id: 'attendance', label: 'Anwesenheit & Zu-/Absagen', icon: CheckSquare },
          { id: 'voting', label: 'Abstimmung', icon: UserCheck },
          { id: 'skaters', label: 'Läufer & Gruppen', icon: Users },
          { id: 'admin', label: 'Zeiten, Gruppen & Links', icon: Settings },
        ];

  const loggedInSkater = skaters.find((s) => s.id === authenticatedSkaterId);
// ... existing code ...
          {/* NAVIGATION TABS */}
          {!isRoleLocked && navTabs.length > 0 && (
            <nav className="flex gap-1 sm:gap-2 mt-5 overflow-x-auto pb-1 -mb-1">
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#F8FAFC] text-[#0F172A] shadow-sm font-bold'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    {tab.badgeCount > 0 && (
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[11px] font-bold ${
                          isActive
                            ? 'bg-[#C8102E] text-white'
                            : 'bg-white/20 text-white'
                        }`}
                      >
                        {tab.badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>
// ... existing code ...
            {activeTab === 'my_training' && (
              <SkaterPortalTab
                slots={slots}
                groups={groups}
                skaters={skaters}
                trainers={trainers}
                schedule={schedule}
                rsvps={rsvps}
                individualTrainings={individualTrainings}
                events={events}
                eventRsvps={eventRsvps}
                upcomingSessions={upcomingSessions}
                metaConfig={metaConfig}
                authenticatedSkaterId={authenticatedSkaterId}
                onLoginSkater={(id) => setAuthenticatedSkaterId(id)}
                onLogoutSkater={() => setAuthenticatedSkaterId(null)}
                onSetRsvp={handleSetRsvp}
                onSetEventRsvp={handleSetEventRsvp}
                onUpdateSkaterPin={handleUpdateSkaterPin}
                showToast={showToast}
              />
            )}

            {activeTab === 'schedule' && (
              <ScheduleTab
                role={role}
                slots={slots}
                groups={groups}
                trainers={trainers}
                skaters={skaters}
                availability={availability}
                schedule={schedule}
                rsvps={rsvps}
                individualTrainings={individualTrainings}
                upcomingSessions={upcomingSessions}
                onGenerate={generateSchedule}
                onManualAssign={handleManualAssign}
                onAddIndividualTraining={handleAddIndividualTraining}
                onDeleteIndividualTraining={handleDeleteIndividualTraining}
                showToast={showToast}
              />
            )}

            {activeTab === 'events' && (
              <EventsTab
                role={role}
                events={events}
                eventRsvps={eventRsvps}
                groups={groups}
                trainers={trainers}
                skaters={skaters}
                user={user}
                onSetEventRsvp={handleSetEventRsvp}
                showToast={showToast}
                setConfirmDialog={setConfirmDialog}
              />
            )}

            {activeTab === 'attendance' && (
              <AttendanceTab
                slots={slots}
                groups={groups}
                skaters={skaters}
                trainers={trainers}
                rsvps={rsvps}
                individualTrainings={individualTrainings}
                upcomingSessions={upcomingSessions}
                onSetRsvp={handleSetRsvp}
                onToggleCheckIn={handleToggleCheckIn}
              />
            )}
// ... existing code ...
// ============================================================================
// PORTAL FÜR LÄUFER: PERSÖNLICHER PIN-LOGIN, WETTKÄMPFE, EINZELTRAINING & ZUSATZPATCH
// ============================================================================
function SkaterPortalTab({
  slots,
  groups,
  skaters,
  trainers,
  schedule,
  rsvps,
  individualTrainings,
  events,
  eventRsvps,
  upcomingSessions,
  metaConfig,
  authenticatedSkaterId,
  onLoginSkater,
  onLogoutSkater,
  onSetRsvp,
  onSetEventRsvp,
  onUpdateSkaterPin,
  showToast,
}) {
  const [selectedLoginSkaterId, setSelectedLoginSkaterId] = useState('');
  const [skaterSearch, setSkaterSearch] = useState('');
  const [pinEntry, setPinEntry] = useState('');
  const [loginError, setLoginError] = useState('');
  const [reasonDrafts, setReasonDrafts] = useState({});
  const [eventNoteDrafts, setEventNoteDrafts] = useState({});

  // Zustände für die selbstständige PIN-Änderung durch den Läufer
  const [showPinEditor, setShowPinEditor] = useState(false);
  const [currentPinCheck, setCurrentPinCheck] = useState('');
  const [newPinDraft, setNewPinDraft] = useState('');
  const [confirmPinDraft, setConfirmPinDraft] = useState('');
  const [pinChangeError, setPinChangeError] = useState('');
  const [isSavingPin, setIsSavingPin] = useState(false);

  const filteredLoginSkaters = useMemo(() => {
// ... existing code ...
  // --------------------------------------------------------------------------
  // SCHRITT 2: EINGELOGGTER LÄUFER – PERSÖNLICHE TRAININGSZEITEN & TERMINE
  // --------------------------------------------------------------------------
  const currentGroup = groups.find((g) => g.id === currentSkater.groupId);
  const myRegularSlotIds = new Set(currentSkater.slotIds || []);

  // Relevante anstehende Wettkämpfe & Vereinstermine für diesen Läufer
  const relevantEvents = useMemo(() => {
    const todayISO = formatISODate(new Date());
    return events.filter((ev) => {
      if ((ev.endDate || ev.startDate || '') < todayISO) return false;
      if (ev.targetGroupId === 'trainers_only') return false;
      if (
        ev.targetGroupId &&
        ev.targetGroupId !== 'all' &&
        ev.targetGroupId !== currentSkater.groupId
      ) {
        return false;
      }
      return true;
    });
  }, [events, currentSkater.groupId]);

  // Persönliche Einzeltrainings (1:1) dieses Läufers
  const myIndividualTrainings = useMemo(
    () => individualTrainings.filter((ind) => ind.skaterId === currentSkater.id),
    [individualTrainings, currentSkater.id]
  );

  // Bereich 1: Eigene Stammzeiten (inkl. Slots mit eingeplantem Einzeltraining)
  const regularSessions = upcomingSessions.filter(
    (sess) =>
      (myRegularSlotIds.has(sess.slot.id) ||
        myIndividualTrainings.some((ind) => ind.slotId === sess.slot.id)) &&
      (sess.slot.trainingType || 'club') === 'club'
  );

  // Bereich 2: Buchbare Zusatzpatches (Patch-Eis Slots + freigegebene Vereins-Slots außerhalb der eigenen Stammzeiten)
  const patchSessions = upcomingSessions.filter((sess) => {
    const type = sess.slot.trainingType || 'club';
    if (type === 'free') return false;
    if (myRegularSlotIds.has(sess.slot.id)) return false;
    return type === 'patch' || Boolean(sess.slot.patchBookable);
  });

  // Bereich 3: Freie Trainings (zusätzlich auswählbar, Selbstzahler, kein Trainer)
  const freeSessions = upcomingSessions.filter(
    (sess) => (sess.slot.trainingType || 'club') === 'free'
  );

  // Zähler für gebuchte Zusatzpatches des Läufers
  const myActivePatchCount = patchSessions.filter(
    (sess) =>
      rsvps[`${currentSkater.id}_${sess.slot.id}_${sess.dateISO}`]?.status === 'yes'
  ).length;

  const handleSaveOwnPin = async (e) => {
    e.preventDefault();
    setPinChangeError('');

    if (
      currentSkater.pin &&
      String(currentPinCheck).trim() !== String(currentSkater.pin).trim()
    ) {
      setPinChangeError('Deine aktuelle PIN stimmt nicht.');
      return;
    }

    const cleanNewPin = String(newPinDraft || '').trim();
    if (!/^\d{4,6}$/.test(cleanNewPin)) {
      setPinChangeError('Die neue PIN muss aus 4 bis 6 Ziffern bestehen.');
      return;
    }

    if (cleanNewPin !== String(confirmPinDraft || '').trim()) {
      setPinChangeError('Die beiden neuen PINs stimmen nicht überein.');
      return;
    }

    setIsSavingPin(true);
    const ok = await onUpdateSkaterPin(currentSkater.id, cleanNewPin);
    setIsSavingPin(false);

    if (ok) {
      setCurrentPinCheck('');
      setNewPinDraft('');
      setConfirmPinDraft('');
      setPinChangeError('');
      setShowPinEditor(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* PERSÖNLICHE KOPFKARTE DES LÄUFERS INKL. PIN-VERWALTUNG */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">
                Hallo {currentSkater.name}!
              </h2>
              {currentGroup && (
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                    (GROUP_COLORS[currentGroup.color] || GROUP_COLORS.sky).badge
                  }`}
                >
                  {currentGroup.name}
                </span>
              )}
              {myIndividualTrainings.length > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-900 border border-rose-300">
                  <Star className="w-3 h-3 text-[#C8102E]" />
                  {myIndividualTrainings.length} Einzeltraining
                  {myIndividualTrainings.length > 1 ? 's' : ''} (1:1)
                </span>
              )}
              {myActivePatchCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-900 border border-indigo-300">
                  <Ticket className="w-3 h-3" />
                  {myActivePatchCount} Zusatzpatch{myActivePatchCount > 1 ? 'es' : ''} gebucht
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Hier findest du anstehende <strong>Wettkämpfe & Vereinstermine</strong>,
              deine festen Stammzeiten (inkl. <strong>Einzeltraining</strong>) sowie
              buchbare <strong>Zusatzpatches</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowPinEditor((prev) => !prev);
                setCurrentPinCheck('');
                setNewPinDraft('');
                setConfirmPinDraft('');
                setPinChangeError('');
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-sky-700" />
              <span>
                {showPinEditor ? 'PIN-Formular schließen' : 'Persönliche PIN ändern'}
              </span>
            </button>

            <button
              type="button"
              onClick={onLogoutSkater}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Abmelden / Läufer wechseln</span>
            </button>
          </div>
        </div>

        {/* PERSÖNLICHE PIN SELBST FESTLEGEN / ÄNDERN */}
        {(showPinEditor || !currentSkater.pin) && (
          <form
            onSubmit={handleSaveOwnPin}
            className="p-4 rounded-xl bg-slate-50 border border-sky-200 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-sky-600" />
                <span>
                  {currentSkater.pin
                    ? 'Eigene persönliche PIN ändern'
                    : 'Persönliche PIN jetzt selbst festlegen'}
                </span>
              </div>
              <span className="text-[11px] text-slate-500">4 bis 6 Ziffern</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {currentSkater.pin && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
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
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-mono tracking-widest"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Neue persönliche PIN *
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-mono tracking-widest"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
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
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-mono tracking-widest"
                  required
                />
              </div>
            </div>

            {pinChangeError && (
              <p className="text-xs font-semibold text-[#C8102E] bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                {pinChangeError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2">
              {currentSkater.pin && (
                <button
                  type="button"
                  onClick={() => setShowPinEditor(false)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Abbrechen
                </button>
              )}
              <button
                type="submit"
                disabled={isSavingPin}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>{isSavingPin ? 'Speichere...' : 'Neue PIN speichern'}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* ==================================================================== */}
      {/* BEREICH 0: WETTKÄMPFE & VEREINSTERMINE (PROMINENT OBEN)              */}
      {/* ==================================================================== */}
      {relevantEvents.length > 0 && (
        <section className="space-y-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2.5 h-6 rounded-full bg-amber-500 inline-block" />
              <span>Wettkämpfe & Vereinstermine</span>
            </h3>
            <p className="text-xs text-slate-500 ml-4.5">
              Melde dich hier verbindlich für Wettkämpfe (inkl. Startklasse) und
              Vereinstermine an oder ab.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relevantEvents.map((ev) => {
              const isComp = ev.eventType === 'competition';
              const personKey = `sk_${currentSkater.id}`;
              const myEvRsvp = eventRsvps[`${ev.id}_${personKey}`];
              const coaches = (ev.coachIds || [])
                .map((cid) => trainers.find((t) => t.id === cid)?.name)
                .filter(Boolean);

              return (
                <div
                  key={ev.id}
                  className={`rounded-2xl border p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-4 ${
                    isComp
                      ? 'bg-gradient-to-br from-amber-50/70 via-white to-rose-50/50 border-amber-300'
                      : 'bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/40 border-sky-200'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      {isComp ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-950 border border-amber-300">
                          <Trophy className="w-3 h-3 text-amber-700" />
                          Wettkampf
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-blue-950 border border-sky-300">
                          <Calendar className="w-3 h-3 text-sky-700" />
                          Vereinstermin
                        </span>
                      )}
                      {ev.location && (
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getLocationBadgeStyle(
                            ev.location
                          )}`}
                        >
                          <MapPin className="w-3 h-3" />
                          {ev.location}
                        </span>
                      )}
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-slate-900">
                      {ev.title}
                    </h4>

                    <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-0.5">
                      {formatGermanDate(ev.startDate)}
                      {ev.endDate && ev.endDate !== ev.startDate
                        ? ` – ${formatGermanDate(ev.endDate)}`
                        : ''}
                      {ev.startTime
                        ? ` • ${ev.startTime}${ev.endTime ? `–${ev.endTime}` : ''} Uhr`
                        : ''}
                    </div>

                    {isComp && ev.registrationDeadline && (
                      <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-xs font-bold text-[#C8102E]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          Meldeschluss: {formatGermanDate(ev.registrationDeadline)}
                        </span>
                      </div>
                    )}

                    {ev.categories && (
                      <div className="text-xs text-slate-700 mt-2">
                        <span className="font-semibold">
                          {isComp ? 'Startklassen:' : 'Teilnehmer:'}
                        </span>{' '}
                        {ev.categories}
                      </div>
                    )}

                    {coaches.length > 0 && (
                      <div className="text-xs text-slate-700 mt-1">
                        <span className="font-semibold">Betreuung vor Ort:</span>{' '}
                        {coaches.join(', ')}
                      </div>
                    )}

                    {ev.description && (
                      <p className="text-xs text-slate-600 mt-2 bg-white/80 p-2.5 rounded-xl border border-slate-200/70">
                        {ev.description}
                      </p>
                    )}
                  </div>

                  {ev.allowRsvp !== false && (
                    <div className="space-y-2 pt-3 border-t border-slate-200/70">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onSetEventRsvp(
                              ev.id,
                              personKey,
                              currentSkater.name,
                              'skater',
                              'yes',
                              eventNoteDrafts[ev.id] ?? myEvRsvp?.note ?? ''
                            )
                          }
                          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                            myEvRsvp?.status === 'yes'
                              ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-emerald-50'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Zusagen</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onSetEventRsvp(
                              ev.id,
                              personKey,
                              currentSkater.name,
                              'skater',
                              'no',
                              eventNoteDrafts[ev.id] ?? myEvRsvp?.note ?? ''
                            )
                          }
                          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                            myEvRsvp?.status === 'no'
                              ? 'bg-[#C8102E] text-white border-rose-700 shadow-xs'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-rose-50'
                          }`}
                        >
                          <XCircle className="w-4 h-4 shrink-0" />
                          <span>Absagen</span>
                        </button>
                      </div>

                      {myEvRsvp && (
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={eventNoteDrafts[ev.id] ?? myEvRsvp.note ?? ''}
                            onChange={(e) =>
                              setEventNoteDrafts((prev) => ({
                                ...prev,
                                [ev.id]: e.target.value,
                              }))
                            }
                            placeholder={
                              myEvRsvp.status === 'yes'
                                ? isComp
                                  ? 'Startklasse / Notiz (z. B. Freiläufer Silber)...'
                                  : 'Notiz (z. B. Anzahl Zuschauer)...'
                                : 'Absagegrund (optional)...'
                            }
                            className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              onSetEventRsvp(
                                ev.id,
                                personKey,
                                currentSkater.name,
                                'skater',
                                myEvRsvp.status,
                                eventNoteDrafts[ev.id] ?? myEvRsvp.note ?? ''
                              )
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs font-semibold cursor-pointer"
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
        </section>
      )}

      {/* ==================================================================== */}
      {/* BEREICH 1: MEINE STAMMZEITEN (VEREINSTRAINING & EINZELTRAINING)      */}
      {/* ==================================================================== */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2.5 h-6 rounded-full bg-[#C8102E] inline-block" />
              <span>1. Meine Stammzeiten (Vereinstraining – Zu- & Absagen)</span>
            </h3>
            <p className="text-xs text-slate-500 ml-4.5">
              Fest zugewiesene Vereinszeiten der nächsten 3 Wochen – inkl.
              eingeteiltem Einzeltraining (1:1).
            </p>
          </div>
        </div>

        {regularSessions.length === 0 ? (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-sm text-slate-500">
            Dir sind aktuell noch keine festen Stammzeiten zugewiesen.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {regularSessions.map((sess) => {
              const { slot, dateISO, dayOfWeek } = sess;
              const rsvpKey = `${currentSkater.id}_${slot.id}_${dateISO}`;
              const myRsvp = rsvps[rsvpKey];
              const status = myRsvp?.status || 'planned';

              const assignedEntry = currentSkater.groupId
                ? schedule[`${slot.id}_${currentSkater.groupId}`]
                : null;
              const assignedTrainer = assignedEntry?.trainerId
                ? trainers.find((t) => t.id === assignedEntry.trainerId)
                : null;

              const slotIndTrainings = myIndividualTrainings.filter(
                (ind) => ind.slotId === slot.id
              );

              return (
                <div
                  key={sess.sessionKey}
                  className={`rounded-2xl border p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-4 transition ${
                    myRsvp?.status === 'no'
                      ? 'bg-rose-50/40 border-rose-200'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-blue-950 border border-sky-200">
                        Stammzeit • Vereinstraining
                      </span>
                      {slot.location && (
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getLocationBadgeStyle(
                            slot.location
                          )}`}
                        >
                          <MapPin className="w-3 h-3" />
                          {slot.location}
                        </span>
                      )}
                      {slotIndTrainings.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-900 border border-rose-300">
                          <Star className="w-3 h-3 text-[#C8102E]" />
                          Einzeltraining • 1:1
                        </span>
                      )}
                    </div>

                    <div className="text-base sm:text-lg font-bold text-slate-900">
                      {getDayLabel(dayOfWeek)}, {formatGermanDate(dateISO)}
                    </div>
                    <div className="text-sm font-semibold text-slate-700">
                      {slot.startTime} – {slot.endTime} Uhr
                    </div>

                    <div className="text-xs text-slate-600 mt-2">
                      Gruppentrainer:{' '}
                      <span className="font-semibold text-slate-900">
                        {assignedTrainer ? assignedTrainer.name : 'Wird noch eingeteilt'}
                      </span>
                    </div>

                    {slotIndTrainings.map((ind) => {
                      const indCoach = trainers.find((t) => t.id === ind.trainerId);
                      return (
                        <div
                          key={ind.id}
                          className="mt-2 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950"
                        >
                          <div className="font-bold flex items-center gap-1 text-[#C8102E]">
                            <Star className="w-3.5 h-3.5" />
                            <span>
                              Einzeltraining mit {indCoach?.name || 'Trainer'}
                            </span>
                          </div>
                          {ind.durationTopic && (
                            <div className="text-rose-900 mt-0.5">
                              {ind.durationTopic}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Nur Zu- und Absage möglich */}
                  <div className="space-y-2 pt-3 border-t border-slate-100">
// ... existing code ...
// ============================================================================
// TAB: WETTKÄMPFE & VEREINSTERMINE (ADMIN-VERWALTUNG & TRAINER-ÜBERSICHT)
// ============================================================================
function EventsTab({
  role,
  events,
  eventRsvps,
  groups,
  trainers,
  skaters,
  user,
  onSetEventRsvp,
  showToast,
  setConfirmDialog,
}) {
  const isAdmin = role === 'admin';

  const [filterType, setFilterType] = useState('all'); // 'all' | 'competition' | 'club_event'
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [eventType, setEventType] = useState('competition');
  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState(addDaysISO(14));
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('16:00');
  const [locationSelect, setLocationSelect] = useState('Schongau');
  const [customLocation, setCustomLocation] = useState('');
  const [registrationDeadline, setRegistrationDeadline] = useState(addDaysISO(5));
  const [categories, setCategories] = useState('');
  const [coachIds, setCoachIds] = useState([]);
  const [targetGroupId, setTargetGroupId] = useState('all');
  const [allowRsvp, setAllowRsvp] = useState(true);
  const [description, setDescription] = useState('');

  const [expandedEventId, setExpandedEventId] = useState(null);
  const [activeTrainerId, setActiveTrainerId] = useState(trainers[0]?.id || '');

  useEffect(() => {
    if (!activeTrainerId && trainers.length > 0) {
      setActiveTrainerId(trainers[0].id);
    }
  }, [trainers, activeTrainerId]);

  const openNewEventForm = (type) => {
    setEditingId(null);
    setEventType(type);
    setTitle('');
    setStartDate(addDaysISO(14));
    setEndDate('');
    setStartTime(type === 'competition' ? '08:30' : '14:00');
    setEndTime(type === 'competition' ? '17:00' : '17:30');
    setLocationSelect('Schongau');
    setCustomLocation('');
    setRegistrationDeadline(addDaysISO(5));
    setCategories(
      type === 'competition'
        ? 'Elemente, Freiläufer, Figurenläufer, Kunstläufer, Nachwuchs'
        : 'Alle Gruppen & Vereinsmitglieder'
    );
    setCoachIds([]);
    setTargetGroupId('all');
    setAllowRsvp(true);
    setDescription('');
    setShowForm(true);
  };

  const startEditEvent = (ev) => {
    setEditingId(ev.id);
    setEventType(ev.eventType || 'competition');
    setTitle(ev.title || '');
    setStartDate(ev.startDate || addDaysISO(14));
    setEndDate(ev.endDate || '');
    setStartTime(ev.startTime || '');
    setEndTime(ev.endTime || '');
    if (EVENT_LOCATIONS.includes(ev.location)) {
      setLocationSelect(ev.location);
      setCustomLocation('');
    } else {
      setLocationSelect('__custom__');
      setCustomLocation(ev.location || '');
    }
    setRegistrationDeadline(ev.registrationDeadline || '');
    setCategories(ev.categories || '');
    setCoachIds(ev.coachIds || []);
    setTargetGroupId(ev.targetGroupId || 'all');
    setAllowRsvp(ev.allowRsvp !== false);
    setDescription(ev.description || '');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCoachSelection = (tid) => {
    setCoachIds((prev) =>
      prev.includes(tid) ? prev.filter((id) => id !== tid) : [...prev, tid]
    );
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    if (!user || !isAdmin || !title.trim() || !startDate) return;

    const finalLocation =
      locationSelect === '__custom__'
        ? customLocation.trim() || 'Auswärts'
        : locationSelect;

    const payload = {
      eventType,
      title: title.trim(),
      startDate,
      endDate: endDate && endDate >= startDate ? endDate : '',
      startTime: startTime.trim(),
      endTime: endTime.trim(),
      location: finalLocation,
      registrationDeadline:
        eventType === 'competition' ? registrationDeadline : registrationDeadline || '',
      categories: categories.trim(),
      coachIds,
      targetGroupId,
      allowRsvp: Boolean(allowRsvp),
      description: description.trim(),
      updatedAt: new Date().toISOString(),
    };

    try {
      if (db) {
        if (editingId) {
          await updateDoc(getPublicDoc('events', editingId), payload);
          showToast(
            eventType === 'competition'
              ? 'Wettkampf aktualisiert.'
              : 'Vereinstermin aktualisiert.'
          );
        } else {
          await addDoc(getPublicCol('events'), payload);
          showToast(
            eventType === 'competition'
              ? 'Neuer Wettkampf veröffentlicht!'
              : 'Neuer Vereinstermin veröffentlicht!'
          );
        }
      }
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      console.error('Fehler beim Speichern des Termins:', err);
      showToast('Termin konnte nicht gespeichert werden.', 'error');
    }
  };

  const handleDeleteEvent = (ev) => {
    setConfirmDialog({
      title: 'Termin löschen?',
      message: `Möchtest du „${ev.title}“ wirklich löschen?`,
      onConfirm: async () => {
        try {
          if (db) await deleteDoc(getPublicDoc('events', ev.id));
          showToast('Termin gelöscht.');
        } catch (err) {
          showToast('Löschen fehlgeschlagen.', 'error');
        }
      },
    });
  };

  const handleCopyEventWhatsApp = (ev) => {
    const isComp = ev.eventType === 'competition';
    const rsvpsForEv = Object.values(eventRsvps).filter(
      (r) => r.eventId === ev.id
    );
    const yesList = rsvpsForEv.filter((r) => r.status === 'yes');
    const noList = rsvpsForEv.filter((r) => r.status === 'no');
    const coaches = (ev.coachIds || [])
      .map((cid) => trainers.find((t) => t.id === cid)?.name)
      .filter(Boolean);

    let text = isComp
      ? `🏆 *TSV Peißenberg Eiskunstlauf – Wettkampf*\n`
      : `📅 *TSV Peißenberg Eiskunstlauf – Vereinstermin*\n`;
    text += `*${ev.title}*\n`;
    text += `🗓️ Datum: ${formatGermanDate(ev.startDate)}${
      ev.endDate && ev.endDate !== ev.startDate
        ? ` – ${formatGermanDate(ev.endDate)}`
        : ''
    }`;
    if (ev.startTime) {
      text += ` (${ev.startTime}${ev.endTime ? `–${ev.endTime}` : ''} Uhr)`;
    }
    text += `\n📍 Ort: *${ev.location}*\n`;
    if (ev.registrationDeadline) {
      text += `⏰ Meldeschluss: *${formatGermanDate(ev.registrationDeadline)}*\n`;
    }
    if (ev.categories) {
      text += `⛸️ ${isComp ? 'Startklassen' : 'Teilnehmer'}: ${ev.categories}\n`;
    }
    if (coaches.length > 0) {
      text += `🧑‍🏫 Betreuung vor Ort: ${coaches.join(', ')}\n`;
    }
    if (ev.description) {
      text += `ℹ️ ${ev.description}\n`;
    }
    text += `\n✅ *Zusagen (${yesList.length}):* ${
      yesList.length > 0
        ? yesList
            .map((r) => `${r.personName}${r.note ? ` (${r.note})` : ''}`)
            .join(', ')
        : 'Noch keine'
    }\n`;
    if (noList.length > 0) {
      text += `❌ *Absagen (${noList.length}):* ${noList
        .map((r) => r.personName)
        .join(', ')}\n`;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('Termin & Teilnehmerliste für WhatsApp kopiert!'));
    }
  };

  const filteredEvents = useMemo(() => {
    if (filterType === 'all') return events;
    return events.filter((ev) => (ev.eventType || 'competition') === filterType);
  }, [events, filterType]);

  return (
    <div className="space-y-6">
      {/* KOPFLEISTE MIT FILTER & SCHNELLSTART-BUTTONS */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Wettkämpfe & Vereinstermine
          </h2>
          <p className="text-sm text-slate-500">
            Verwalte Wettkämpfe (inkl. Meldeschluss, Startklassen & Betreuung) sowie
            Vereinstermine und sieh alle Rückmeldungen live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {[
              { id: 'all', label: `Alle (${events.length})` },
              {
                id: 'competition',
                label: `Wettkämpfe (${
                  events.filter((e) => (e.eventType || 'competition') === 'competition')
                    .length
                })`,
              },
              {
                id: 'club_event',
                label: `Vereinstermine (${
                  events.filter((e) => e.eventType === 'club_event').length
                })`,
              },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterType(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  filterType === f.id
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() => openNewEventForm('competition')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                <span>+ Wettkampf anlegen</span>
              </button>
              <button
                type="button"
                onClick={() => openNewEventForm('club_event')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>+ Vereinstermin anlegen</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* FORMULAR FÜR NEUE / BEARBEITETE WETTKÄMPFE & VEREINSTERMINE */}
      {isAdmin && showForm && (
        <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-md border-2 border-amber-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              {eventType === 'competition' ? (
                <>
                  <Trophy className="w-5 h-5 text-amber-600" />
                  <span>
                    {editingId ? 'Wettkampf bearbeiten' : 'Neuen Wettkampf anlegen'}
                  </span>
                </>
              ) : (
                <>
                  <Calendar className="w-5 h-5 text-sky-600" />
                  <span>
                    {editingId
                      ? 'Vereinstermin bearbeiten'
                      : 'Neuen Vereinstermin anlegen'}
                  </span>
                </>
              )}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            >
              Schließen
            </button>
          </div>

          <form onSubmit={handleSaveEvent} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Terminart
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEventType('competition')}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      eventType === 'competition'
                        ? 'bg-amber-500 text-white border-amber-600'
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    Wettkampf
                  </button>
                  <button
                    type="button"
                    onClick={() => setEventType('club_event')}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      eventType === 'club_event'
                        ? 'bg-[#0F172A] text-white border-[#0F172A]'
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    Vereinstermin
                  </button>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {eventType === 'competition'
                    ? 'Wettkampfname *'
                    : 'Titel des Vereinstermins *'}
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    eventType === 'competition'
                      ? 'z. B. Oberbayerische Meisterschaft / Nachwuchspokal'
                      : 'z. B. Schaulaufen, Prüfungstag, Elternabend'
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Startdatum *
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Enddatum (optional)
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Beginn
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Ende (ca.)
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Austragungsort / Eisstadion
                </label>
                <select
                  value={locationSelect}
                  onChange={(e) => setLocationSelect(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {EVENT_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                  <option value="__custom__">+ Freier Auswärtsort...</option>
                </select>
                {locationSelect === '__custom__' && (
                  <input
                    type="text"
                    value={customLocation}
                    onChange={(e) => setCustomLocation(e.target.value)}
                    placeholder="Auswärtsort eingeben..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm mt-2"
                    required
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {eventType === 'competition'
                    ? 'Meldeschluss (Anmeldefrist)'
                    : 'Rückmeldefrist (optional)'}
                </label>
                <input
                  type="date"
                  value={registrationDeadline}
                  onChange={(e) => setRegistrationDeadline(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Zielgruppe
                </label>
                <select
                  value={targetGroupId}
                  onChange={(e) => setTargetGroupId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option value="all">Alle Gruppen & Läufer</option>
                  <option value="trainers_only">Nur Trainer (intern)</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      Nur Gruppe: {g.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {eventType === 'competition'
                    ? 'Startklassen / Kategorien'
                    : 'Teilnehmerkreis / Programm'}
                </label>
                <input
                  type="text"
                  value={categories}
                  onChange={(e) => setCategories(e.target.value)}
                  placeholder="z. B. Elemente, Freiläufer, Figurenläufer, Kunstläufer, Nachwuchs"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Betreuende Trainer vor Ort (Mehrfachauswahl)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {trainers.map((tr) => {
                    const active = coachIds.includes(tr.id);
                    return (
                      <button
                        type="button"
                        key={tr.id}
                        onClick={() => toggleCoachSelection(tr.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                          active
                            ? 'bg-emerald-600 text-white border-emerald-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {active ? '✓ ' : ''}
                        {tr.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Treffpunkt, Ausschreibung & Hinweise
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="z. B. Treffpunkt 60 Min. vor Start, Startgebühr, Musik-MP3 mitbringen..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowRsvp}
                  onChange={(e) => setAllowRsvp(e.target.checked)}
                  className="rounded text-[#0EA5E9]"
                />
                <span>Zu- und Absagen im Läufer-Portal aktivieren</span>
              </label>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#C8102E] hover:bg-rose-700 text-white text-sm font-bold shadow-xs cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingId ? 'Änderungen speichern' : 'Termin veröffentlichen'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* TRAINER SELBST-RÜCKMELDUNG LEISTE */}
      {trainers.length > 0 && (
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-slate-600">
            <strong className="text-slate-900">Trainer-Rückmeldung:</strong> Wähle
            deinen Namen, um dich für Wettkämpfe/Termine als betreuender Trainer zu-
            oder abzusagen:
          </div>
          <select
            value={activeTrainerId}
            onChange={(e) => setActiveTrainerId(e.target.value)}
            className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs sm:text-sm font-bold text-slate-900"
          >
            {trainers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* LISTE DER WETTKÄMPFE & VEREINSTERMINE */}
      {filteredEvents.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center text-slate-500">
          Keine Termine für diese Auswahl vorhanden.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {filteredEvents.map((ev) => {
            const isComp = (ev.eventType || 'competition') === 'competition';
            const rsvpsForEv = Object.values(eventRsvps).filter(
              (r) => r.eventId === ev.id
            );
            const yesList = rsvpsForEv.filter((r) => r.status === 'yes');
            const noList = rsvpsForEv.filter((r) => r.status === 'no');

            const activeTr = trainers.find((t) => t.id === activeTrainerId);
            const trKey = activeTr ? `tr_${activeTr.id}` : '';
            const myTrRsvp = trKey ? eventRsvps[`${ev.id}_${trKey}`] : null;

            const coaches = (ev.coachIds || [])
              .map((cid) => trainers.find((t) => t.id === cid)?.name)
              .filter(Boolean);

            const isExpanded = expandedEventId === ev.id;

            return (
              <div
                key={ev.id}
                className={`rounded-2xl border shadow-sm overflow-hidden ${
                  isComp
                    ? 'bg-gradient-to-r from-amber-50/60 via-white to-rose-50/40 border-amber-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {isComp ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-950 border border-amber-300">
                          <Trophy className="w-3.5 h-3.5 text-amber-700" />
                          Wettkampf
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-100 text-blue-950 border border-sky-200">
                          <Calendar className="w-3.5 h-3.5 text-sky-700" />
                          Vereinstermin
                        </span>
                      )}

                      {ev.location && (
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getLocationBadgeStyle(
                            ev.location
                          )}`}
                        >
                          <MapPin className="w-3 h-3" />
                          {ev.location}
                        </span>
                      )}

                      {ev.registrationDeadline && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-[#C8102E] border border-rose-200">
                          <Clock className="w-3 h-3" />
                          Meldeschluss: {formatGermanDate(ev.registrationDeadline)}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                      {ev.title}
                    </h3>

                    <div className="text-sm font-semibold text-slate-700">
                      {formatGermanDate(ev.startDate)}
                      {ev.endDate && ev.endDate !== ev.startDate
                        ? ` – ${formatGermanDate(ev.endDate)}`
                        : ''}
                      {ev.startTime
                        ? ` • ${ev.startTime}${ev.endTime ? `–${ev.endTime}` : ''} Uhr`
                        : ''}
                    </div>

                    {ev.categories && (
                      <div className="text-xs text-slate-700">
                        <span className="font-semibold">
                          {isComp ? 'Startklassen:' : 'Teilnehmer:'}
                        </span>{' '}
                        {ev.categories}
                      </div>
                    )}

                    {coaches.length > 0 && (
                      <div className="text-xs text-slate-700">
                        <span className="font-semibold">Betreuung vor Ort:</span>{' '}
                        {coaches.join(', ')}
                      </div>
                    )}

                    {ev.description && (
                      <p className="text-xs text-slate-600 max-w-3xl pt-1">
                        {ev.description}
                      </p>
                    )}
                  </div>

                  {/* RECHTE SEITE: ZUSAGEN-ZÄHLER, TRAINER-RSVP & ADMIN-AKTIONEN */}
                  <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        ✓ {yesList.length} Zusagen
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
                        ✗ {noList.length} Absagen
                      </span>
                    </div>

                    {activeTr && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onSetEventRsvp(
                              ev.id,
                              trKey,
                              `${activeTr.name} (Trainer)`,
                              'trainer',
                              'yes',
                              'Betreuung vor Ort'
                            )
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                            myTrRsvp?.status === 'yes'
                              ? 'bg-emerald-600 text-white border-emerald-700'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-emerald-50'
                          }`}
                        >
                          Trainer-Zusage
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onSetEventRsvp(
                              ev.id,
                              trKey,
                              `${activeTr.name} (Trainer)`,
                              'trainer',
                              'no',
                              ''
                            )
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                            myTrRsvp?.status === 'no'
                              ? 'bg-[#C8102E] text-white border-rose-700'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-rose-50'
                          }`}
                        >
                          Keine Zeit
                        </button>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedEventId(isExpanded ? null : ev.id)
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer"
                      >
                        <ClipboardList className="w-3.5 h-3.5" />
                        <span>Teilnehmerliste ({rsvpsForEv.length})</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyEventWhatsApp(ev)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs font-semibold cursor-pointer"
                        title="Für WhatsApp kopieren"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </button>

                      {isAdmin && (
                        <>
                          <button
                            type="button"
                            onClick={() => startEditEvent(ev)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-sky-700 hover:bg-sky-50 cursor-pointer"
                            title="Bearbeiten"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteEvent(ev)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-[#C8102E] hover:bg-rose-50 cursor-pointer"
                            title="Löschen"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* AUFKLAPPBARE TEILNEHMER- & RÜCKMELDELISTE */}
                {isExpanded && (
                  <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-bold text-emerald-800 mb-2">
                        ✓ Zusagen ({yesList.length})
                      </div>
                      {yesList.length === 0 ? (
                        <p className="text-xs text-slate-400 italic">
                          Noch keine Zusagen eingegangen.
                        </p>
                      ) : (
                        <div className="space-y-1.5">
                          {yesList.map((r) => {
                            const sk =
                              r.personRole === 'skater'
                                ? skaters.find(
                                    (s) => `sk_${s.id}` === r.personKey
                                  )
                                : null;
                            const grp = sk
                              ? groups.find((g) => g.id === sk.groupId)
                              : null;
                            return (
                              <div
                                key={r.personKey}
                                className="px-3 py-2 rounded-xl bg-white border border-emerald-200 text-xs flex flex-wrap items-center justify-between gap-2"
                              >
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-bold text-slate-900">
                                    {r.personName}
                                  </span>
                                  {grp && (
                                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px]">
                                      {grp.name}
                                    </span>
                                  )}
                                </div>
                                {r.note && (
                                  <span className="font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                    {r.note}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="text-xs font-bold text-[#C8102E] mb-2">
                        ✗ Absagen ({noList.length})
                      </div>
                      {noList.length === 0 ? (
                        <p className="text-xs text-slate-400 italic">
                          Keine Absagen vorhanden.
                        </p>
                      ) : (
                        <div className="space-y-1.5">
                          {noList.map((r) => (
                            <div
                              key={r.personKey}
                              className="px-3 py-2 rounded-xl bg-white border border-rose-200 text-xs flex flex-wrap items-center justify-between gap-2"
                            >
                              <span className="font-semibold text-slate-700">
                                {r.personName}
                              </span>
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
      )}
    </div>
  );
}

// ============================================================================
// TAB: ANWESENHEIT & ZU-/ABSAGEN FÜR TRAINER & ADMINS
// ============================================================================
function AttendanceTab({
  slots,
  groups,
  skaters,
  trainers,
  rsvps,
  individualTrainings,
  upcomingSessions,
  onSetRsvp,
  onToggleCheckIn,
}) {
// ... existing code ...
  // Läufer für den gewählten Termin (Stammzeit, Einzeltraining, Zusatzpatch oder Freies Training)
  const sessionSkaters = useMemo(() => {
    if (!activeSession) return [];
    const { slot, dateISO } = activeSession;
    const type = slot.trainingType || 'club';

    return skaters
      .filter((sk) => {
        const r = rsvps[`${sk.id}_${slot.id}_${dateISO}`];
        if (r && r.status !== 'cancelled') return true;
        if (type === 'club' && (sk.slotIds || []).includes(slot.id)) return true;
        if (
          individualTrainings.some(
            (ind) => ind.slotId === slot.id && ind.skaterId === sk.id
          )
        ) {
          return true;
        }
        return false;
      })
      .map((sk) => {
        const r = rsvps[`${sk.id}_${slot.id}_${dateISO}`];
        const isRegularSlot =
          type === 'club' && (sk.slotIds || []).includes(slot.id);
        const isPatch =
          r?.bookingType === 'patch' || (type === 'patch' && r?.status === 'yes');
        const indItems = individualTrainings.filter(
          (ind) => ind.slotId === slot.id && ind.skaterId === sk.id
        );
        const status =
          r?.status ||
          (isRegularSlot || indItems.length > 0 ? 'planned' : 'open');

        return {
          skater: sk,
          rsvp: r,
          status,
          isPatch,
          isRegularSlot,
          indItems,
          checkedIn: Boolean(r?.checkedIn),
        };
      });
  }, [activeSession, skaters, rsvps, individualTrainings]);
// ... existing code ...
            <div className="divide-y divide-slate-100">
              {sessionSkaters.map(
                ({ skater, rsvp, status, isPatch, indItems, checkedIn }) => {
                  const group = groups.find((g) => g.id === skater.groupId);
                  return (
                    <div
                      key={skater.id}
// ... existing code ...
                            {isPatch ? (
                              <ZusatzpatchBadge />
                            ) : (activeSession.slot.trainingType || 'club') ===
                              'club' ? (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                                Stammzeit
                              </span>
                            ) : null}
                            {indItems.map((ind) => {
                              const tr = trainers.find(
                                (t) => t.id === ind.trainerId
                              );
                              return (
                                <span
                                  key={ind.id}
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-900 border border-rose-300"
                                >
                                  <Star className="w-3 h-3 text-[#C8102E]" />
                                  Einzeltraining 1:1 ({tr?.name || 'Trainer'})
                                </span>
                              );
                            })}
                          </div>
                          {rsvp?.reason && (
// ... existing code ...
// ============================================================================
// TAB 1: TRAININGSPLAN (INKL. 1:1 TRAINER-GRUPPEN & EINZELTRAINING 1:1)
// ============================================================================
function ScheduleTab({
  role,
  slots,
  groups,
  trainers,
  skaters,
  availability,
  schedule,
  rsvps,
  individualTrainings,
  upcomingSessions,
  onGenerate,
  onManualAssign,
  onAddIndividualTraining,
  onDeleteIndividualTraining,
  showToast,
}) {
  const [expandedGroups, setExpandedGroups] = useState({});
  const [locationFilter, setLocationFilter] = useState('all');
  const [openIndSlotId, setOpenIndSlotId] = useState(null);
  const [indSkaterId, setIndSkaterId] = useState('');
  const [indTrainerId, setIndTrainerId] = useState('');
  const [indDurationTopic, setIndDurationTopic] = useState(
    '15 Min. Kürprogramm & Sprünge'
  );

  const isAdmin = role === 'admin';
// ... existing code ...
      activeGroups.forEach((group) => {
        const regSkaters = getRegularSkatersFor(slot.id, group.id);
        const patchSkaters = getPatchSkatersFor(slot.id, group.id);
        const entry = schedule[`${slot.id}_${group.id}`];
        const trainer = trainers.find((t) => t.id === entry?.trainerId);
        const trainerText = trainer ? trainer.name : '⚠️ KEIN TRAINER ZUGETEILT';

        const namesList = [
          ...regSkaters.map((s) => s.name),
          ...patchSkaters.map((s) => `${s.name} [Zusatzpatch]`),
        ];

        text += `   • *${group.name}* (${namesList.length} Läufer): ${trainerText}\n`;
        text += `     Läufer: ${namesList.join(', ')}\n`;
      });

      const slotIndividuals = individualTrainings.filter(
        (ind) => ind.slotId === slot.id
      );
      if (slotIndividuals.length > 0) {
        slotIndividuals.forEach((ind) => {
          const sk = skaters.find((s) => s.id === ind.skaterId);
          const tr = trainers.find((t) => t.id === ind.trainerId);
          text += `   ⭐ *Einzeltraining (1:1):* ${sk?.name || 'Läufer'} mit *${
            tr?.name || 'Trainer'
          }* (${ind.durationTopic || '15 Min.'})\n`;
        });
      }
      text += `\n`;
    });
// ... existing code ...
                  {/* Gruppen-Liste & Einzeltrainings (1:1) */}
                  <div className="p-4 sm:p-5 space-y-4">
                    {activeGroups.length === 0 ? (
                      <p className="text-sm text-slate-400 italic">
                        Für diese Trainingszeit sind aktuell keine Gruppen angemeldet.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {activeGroups.map((group) => {
// ... existing code ...
                        })}
                      </div>
                    )}

                    {/* EINZELTRAININGS (1:1) IN DIESER EISZEIT */}
                    {(() => {
                      const slotInds = individualTrainings.filter(
                        (ind) => ind.slotId === slot.id
                      );
                      const isFormOpen = openIndSlotId === slot.id;

                      if (slotInds.length === 0 && !isAdmin) return null;

                      return (
                        <div className="pt-3 border-t border-slate-200/80">
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                            <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                              <Star className="w-3.5 h-3.5 text-[#C8102E]" />
                              <span>
                                Einzeltraining (1:1-Training) in dieser Eiszeit (
                                {slotInds.length})
                              </span>
                            </div>

                            {isAdmin && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (isFormOpen) {
                                    setOpenIndSlotId(null);
                                  } else {
                                    setOpenIndSlotId(slot.id);
                                    setIndSkaterId(skaters[0]?.id || '');
                                    setIndTrainerId(trainers[0]?.id || '');
                                    setIndDurationTopic(
                                      '15 Min. Kürprogramm & Sprünge'
                                    );
                                  }
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-[#C8102E] border border-rose-200 text-xs font-bold transition cursor-pointer no-print"
                              >
                                <UserPlus className="w-3.5 h-3.5" />
                                <span>
                                  {isFormOpen
                                    ? 'Schließen'
                                    : '+ Einzeltraining (1:1) einteilen'}
                                </span>
                              </button>
                            )}
                          </div>

                          {isAdmin && isFormOpen && (
                            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 mb-3 grid grid-cols-1 sm:grid-cols-4 gap-2.5 no-print">
                              <select
                                value={indSkaterId}
                                onChange={(e) => setIndSkaterId(e.target.value)}
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                              >
                                {skaters.map((sk) => (
                                  <option key={sk.id} value={sk.id}>
                                    Läufer: {sk.name}
                                  </option>
                                ))}
                              </select>

                              <select
                                value={indTrainerId}
                                onChange={(e) => setIndTrainerId(e.target.value)}
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                              >
                                {trainers.map((tr) => (
                                  <option key={tr.id} value={tr.id}>
                                    Trainer: {tr.name}
                                  </option>
                                ))}
                              </select>

                              <input
                                type="text"
                                value={indDurationTopic}
                                onChange={(e) =>
                                  setIndDurationTopic(e.target.value)
                                }
                                placeholder="Dauer & Thema (z. B. 15 Min. Kür)"
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs"
                              />

                              <button
                                type="button"
                                onClick={() => {
                                  onAddIndividualTraining({
                                    slotId: slot.id,
                                    skaterId: indSkaterId,
                                    trainerId: indTrainerId,
                                    durationTopic: indDurationTopic,
                                  });
                                  setOpenIndSlotId(null);
                                }}
                                className="rounded-lg bg-[#C8102E] hover:bg-rose-700 text-white text-xs font-bold py-2 px-3 cursor-pointer"
                              >
                                1:1 speichern
                              </button>
                            </div>
                          )}

                          {slotInds.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                              {slotInds.map((ind) => {
                                const sk = skaters.find(
                                  (s) => s.id === ind.skaterId
                                );
                                const tr = trainers.find(
                                  (t) => t.id === ind.trainerId
                                );
                                return (
                                  <div
                                    key={ind.id}
                                    className="p-3 rounded-xl bg-gradient-to-r from-rose-50 to-amber-50/50 border border-rose-200 flex items-center justify-between gap-2"
                                  >
                                    <div>
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-900 border border-rose-300">
                                          <Star className="w-2.5 h-2.5 text-[#C8102E]" />
                                          Einzeltraining • 1:1
                                        </span>
                                        <span className="text-xs font-bold text-slate-900">
                                          {sk?.name || 'Läufer'}
                                        </span>
                                      </div>
                                      <div className="text-xs text-slate-700 mt-1">
                                        Trainer:{' '}
                                        <strong>{tr?.name || 'Offen'}</strong>
                                      </div>
                                      {ind.durationTopic && (
                                        <div className="text-[11px] text-slate-500">
                                          {ind.durationTopic}
                                        </div>
                                      )}
                                    </div>

                                    {isAdmin && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onDeleteIndividualTraining(ind.id)
                                        }
                                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#C8102E] hover:bg-rose-100 transition cursor-pointer no-print"
                                        title="Einzeltraining entfernen"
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
                      );
                    })()}
                  </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
// ... existing code ...

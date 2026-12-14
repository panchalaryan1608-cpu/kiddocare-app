import React, { useState, useEffect, useRef } from 'react';
import {
  Thermometer, Pill, Star, Mic, MicOff, Volume2,
  HeartPulse, CheckCircle2, Circle, Printer, LogOut,
  Syringe, Clock, Baby, Lock, Mail, User, ShieldCheck,
  PhoneCall, Scale, Ruler, Edit3, Plus, X, FileText,
  LayoutDashboard, Menu, Camera, Trash2, Download, Sparkles,
  Upload, Aperture, GraduationCap, Trophy, Award,
  Calendar, BookOpen, BarChart3, Users, Wallet, Table
} from 'lucide-react';

const AUTH_KEY = 'kiddocare_parent_user_v1';
const DATA_KEY = 'kiddocare_dashboard_data_v1';
const SYNC_TARGET_KEY = 'kiddocare_next_sync_at_v1';
const AUTOPILOT_KEY = 'kiddocare_autopilot_v1';
const API_URL = 'http://localhost:5005/api';

const ALL_STANDARDS = [
  'Nursery',
  'Jr. KG (LKG)',
  'Sr. KG (UKG)',
  'Standard 1',
  'Standard 2',
  'Standard 3',
  'Standard 4',
  'Standard 5',
  'Standard 6',
  'Standard 7',
  'Standard 8',
  'Standard 9',
  'Standard 10 (SSC)',
  'Standard 11',
  'Standard 12 (HSC)'
];

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const ACHIEVEMENT_CATEGORIES = [
  'Baby Firsts',
  'Academic & School',
  'Sports & Fitness',
  'Art, Music & Dance',
  'Good Habits & Kindness',
  'Competition / Award'
];

const QUICK_BADGES = [
  { title: 'First Independent Steps', category: 'Baby Firsts', note: 'Walked without support!' },
  { title: 'First Word Spoken', category: 'Baby Firsts', note: 'Spoke first clear word.' },
  { title: 'Self-Feeding Star', category: 'Good Habits & Kindness', note: 'Ate meal independently.' },
  { title: 'Drawing & Art Winner', category: 'Art, Music & Dance', note: 'Won appreciation in art.' },
  { title: 'Sports Day Champion', category: 'Sports & Fitness', note: 'Participated and won medal.' },
  { title: 'Class Topper / Star Student', category: 'Academic & School', note: 'Outstanding school performance.' }
];

const FEEDING_GUIDES = {
  '0-6': {
    label: '0-6m',
    title: '0-6 MONTHS (EXCLUSIVE MILK STAGE)',
    desc: 'Aa stage ma baby nu pet (stomach) khub nanu ane sensitive hoy che. Khali maa nu dudh (breastmilk) ke formula milk mathi j badha poshak tatvo ane pani mali jay che.',
    give: 'Breastmilk (On demand - har 2-3 kalake) • Pediatrician-approved Formula Milk',
    avoid: 'Pani (Water) • Madh (Honey - botulism risk) • Cow/Buffalo Milk • Ghutti / Solid Foods / Biscuits'
  },
  '6-8': {
    label: '6-8m',
    title: '6-8 MONTHS (SOFT SOLIDS & PUREES)',
    desc: '6 mahina pachi baby solid food mate ready thay che. Dhire-dhire 1-2 chamchi soft, patlu ane mashelu khavanu chalu karvu. Navo food 3-day rule thi try karvo jethi allergy khabar pade.',
    give: 'Breastmilk/Formula • Mag nu Pani (Dal water) • Soft Khichdi / Ragi / Rice Cereal • Steamed Apple, Banana, Carrot Puree • Thodu ukalelu-thandu pani',
    avoid: 'Mithu (Salt) • Khand (Sugar) • Madh (Honey) • Cow/Buffalo Milk • Whole nuts / kadak tukda'
  },
  '8-12': {
    label: '8-12m',
    title: '8-12 MONTHS (MASHED MEALS & FINGER FOODS)',
    desc: 'Aa age ma baby chavvanu (chewing) shikhe che. Khavanu thodu ghatt (mashed) rakhvu ane soft finger foods aapva jethi baby pote hath thi khata shikhe.',
    give: 'Ghatt Khichdi + thodu Ghee • Dal ma bhinjaveli soft Roti • Dahi (Curd) / Paneer • Soft fruits (Papaya, Chikoo, Banana) • Bafela soft shakbhaji',
    avoid: 'Madh (1 varsh sudhi nahi) • Kachu Cow/Buffalo Milk • Packaged juices / Biscuits • Cha / Coffee • Vadhare mithu ke khand'
  },
  '12+': {
    label: '12m+',
    title: '12+ MONTHS (FAMILY FOOD STAGE)',
    desc: '1 varsh pachi baby ghar nu sadu ane paushtik khavanu khai sake che. Divas ma 3 main meals ane 2 healthy snacks aapva ane dhire-dhire bottle chhodavvi.',
    give: 'Ghar nu soft khavanu (Roti, Shak, Dal-Bhat, Poha, Upma, Thepla) • Full-fat Milk & Dahi • Dry fruit powder • Seasonal fruits',
    avoid: 'Aakha dry fruits / Popcorn (gala ma atakvanu jokham) • Cold drinks / Chips / Bakery items • Vadhare tikhu ke talelu khavanu'
  }
};

const DIAPER_GUIDES = {
  '0-3': {
    label: '0-3m',
    title: '0-3 MONTHS (NEWBORN STAGE)',
    prefer: 'Soft Cotton Langot (Most Preferred)',
    why: 'Newborn skin khub sensitive hoy che. Cotton langot thi airflow rahe che ane diaper rash thata nathi.',
    tip: 'Raate lambi nindar mate ya travel vakhte j breathable newborn diaper use karvu.'
  },
  '3-6': {
    label: '3-6m',
    title: '3-6 MONTHS (ACTIVE INFANT)',
    prefer: 'Cotton Langot (Day) + Diaper (Night/Outing)',
    why: 'Divas ma langot thi skin free rahe che, ane raate diaper thi baby ne 6-8 kalak shanti thi nindar aave che.',
    tip: 'Dar 3-4 kalake diaper change karvu ane roj 15-20 min diaper-free time aapvo.'
  },
  '6-12': {
    label: '6-12m',
    title: '6-12 MONTHS (SITTING & CRAWLING)',
    prefer: 'Reusable Cloth Diaper / Pant-Style Diaper',
    why: 'Baby bethva ane crawling karva lage che, etle normal langot khuli sake che. Pant-style best fit aape che.',
    tip: 'Wetness indicator check karta rehvu ane jarur pade to rash cream / coconut oil lagavvu.'
  },
  '12+': {
    label: '12m+',
    title: '12+ MONTHS (WALKING & TODDLER)',
    prefer: 'Cotton Training Pants (Day) + Pant Diaper (Night)',
    why: 'Divas ma cotton underwear/training pants thi baby comfortable rahe che ane potty training easy thay che.',
    tip: '18 months pachi dhire-dhire potty training start kari sakay.'
  }
};

const offsetDateStr = (days) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);

const DEFAULT_STATE = {
  childName: 'Anuj',
  ageLabel: '12 Days old',
  weight: '4.5',
  height: '54',
  doctorName: 'Dr. Mehta (Pediatrician)',
  doctorPhone: '+919876543210',
  sleepState: 'Awake',
  sleepChangedAt: Date.now() - 20 * 60000,
  lastFeed: 'Breastmilk',
  lastFeedAt: Date.now() - 35 * 60000,
  diaperStatus: 'Cloth Langot',
  lastDiaperAt: Date.now() - 25 * 60000,
  clothCount: 1,
  disposableCount: 0,
  alerts: { temp: true, medicine: true, feeding: true, diaper: true },
  temps: [
    { id: 1, val: 98.6, status: 'NORMAL RANGE', time: '10:05 PM' },
    { id: 2, val: 101.4, status: 'HIGH FEVER SPIKE', time: '10:09 PM' },
    { id: 3, val: 96.4, status: 'LOW TEMP DROP', time: '10:11 PM' },
    { id: 4, val: 101.4, status: 'HIGH FEVER SPIKE', time: '10:12 PM' },
    { id: 5, val: 98.8, status: 'NORMAL RANGE', time: '10:14 PM' },
    { id: 6, val: 96.1, status: 'LOW TEMP DROP', time: '10:15 PM' },
    { id: 7, val: 101.4, status: 'HIGH FEVER SPIKE', time: '10:16 PM' },
    { id: 8, val: 99.1, status: 'NORMAL RANGE', time: '10:18 PM' }
  ],
  medicines: [
    { id: 1, name: 'Paracetamol Syrup', form: 'Syrup (ml)', dose: '2.5 ml', time: '10:16 PM', repeat: 'Every 4 Hours', done: false }
  ],
  feedsCount: 2,
  diapersCount: 1,
  logs: [
    { id: 1, text: 'Breastmilk feeding completed', time: '10:00 PM', type: 'Feed' },
    { id: 2, text: 'Cloth langot changed', time: '09:30 PM', type: 'Diaper' }
  ],
  growthHistory: [
    { id: 1, date: '02/12/2026', weight: '3.9', height: '51' },
    { id: 2, date: '14/12/2026', weight: '4.5', height: '54' }
  ],
  milestones: [
    { id: 1, title: 'First Social Smile', month: 2, done: true, achievedDate: '12/12/2026' },
    { id: 2, title: 'Holds Head Steady', month: 4, done: false, achievedDate: null },
    { id: 3, title: 'Rolls Over', month: 6, done: false, achievedDate: null }
  ],
  vaccines: [
    { id: 1, name: 'BCG (At Birth)', done: true },
    { id: 2, name: 'OPV-0 (At Birth)', done: true },
    { id: 3, name: 'Hepatitis B (6 Weeks)', done: false },
    { id: 4, name: 'DTP-1 (6 Weeks)', done: false },
    { id: 5, name: 'Rotavirus (6 Weeks)', done: false }
  ],
  memories: [],
  achievements: [
    {
      id: 1,
      title: 'First Word Spoken ("Maa")',
      category: 'Baby Firsts',
      ageOrClass: '8 Months',
      date: offsetDateStr(-4),
      note: 'Said Maa clearly for the very first time!',
      photoData: ''
    }
  ],
  schoolReports: [
    {
      id: 1,
      standard: 'Nursery',
      term: 'Term 1 Assessment',
      academicYear: '2026-27',
      attendance: '95%',
      remarks: 'Very active child, participates happily in rhymes and coloring.',
      subjects: [
        { id: 101, name: 'English Rhymes & Phonics', obtained: 46, max: 50 },
        { id: 102, name: 'Number Fun (Maths)', obtained: 44, max: 50 },
        { id: 103, name: 'Drawing & Coloring', obtained: 48, max: 50 },
        { id: 104, name: 'General Awareness', obtained: 45, max: 50 }
      ],
      totalObtained: 183,
      totalMax: 200,
      percentage: '91.5',
      grade: 'A+',
      photoData: ''
    }
  ],
  exams: [
    {
      id: 1,
      examName: 'Unit Test 2',
      subject: 'Mathematics',
      date: offsetDateStr(4),
      syllabus: 'Chapters 1 to 4 (Numbers, Addition & Shapes)'
    },
    {
      id: 2,
      examName: 'Unit Test 2',
      subject: 'English & Phonics',
      date: offsetDateStr(7),
      syllabus: 'A-Z Sounds, Rhymes & Picture Reading'
    }
  ],
  homeworks: [
    {
      id: 1,
      subject: 'Mathematics',
      task: 'Complete Counting Worksheet Page 14-15',
      dueDate: offsetDateStr(1),
      done: false
    },
    {
      id: 2,
      subject: 'Drawing & Craft',
      task: 'Paste 5 seasonal fruit pictures in scrapbook',
      dueDate: offsetDateStr(3),
      done: true
    }
  ],
  teachers: [
    {
      id: 1,
      name: 'Mrs. Priya Shah',
      role: 'Class Teacher',
      phone: '+919825012345'
    },
    {
      id: 2,
      name: 'Mr. Rohan Patel',
      role: 'Tuition / Activity Mentor',
      phone: '+919879054321'
    }
  ],
  ptmNotes: [
    {
      id: 1,
      date: offsetDateStr(-10),
      teacherName: 'Mrs. Priya Shah',
      feedback: 'Good handwriting and social behavior. Encourage 15 mins daily reading at home.'
    }
  ],
  timetable: [
    { id: 1, day: 'Monday', time: '08:30 AM - 12:30 PM', activity: 'Regular School Classes (English, Maths, Art)' },
    { id: 2, day: 'Monday', time: '04:30 PM - 05:30 PM', activity: 'Evening Tuition & Homework Practice' },
    { id: 3, day: 'Wednesday', time: '10:00 AM - 11:00 AM', activity: 'Sports & Outdoor Games Period' },
    { id: 4, day: 'Saturday', time: '09:00 AM - 11:30 AM', activity: 'Drawing, Rhymes & Activity Club' }
  ],
  fees: [
    {
      id: 1,
      title: 'Term 1 School Tuition Fee',
      amount: '12500',
      dueDate: offsetDateStr(-15),
      paid: true,
      receiptData: ''
    },
    {
      id: 2,
      title: 'Term 2 School Fee + Activity Kit',
      amount: '12500',
      dueDate: offsetDateStr(12),
      paid: false,
      receiptData: ''
    }
  ]
};

const CRY_RESULTS = [
  { type: 'Hunger ("Neh" Sound)', conf: '91%', tip: 'Offer breastmilk or formula immediately.' },
  { type: 'Sleepy / Tired ("Owh" Sound)', conf: '86%', tip: 'Dim lights and gently rock the baby.' },
  { type: 'Diaper / Discomfort ("Heh" Sound)', conf: '84%', tip: 'Check cloth langot or room temperature.' },
  { type: 'Gas / Burp Needed ("Eh" Sound)', conf: '88%', tip: 'Hold upright on shoulder and pat back gently.' }
];

const cleanUnit = (val, unitStr) => {
  const cleaned = String(val || '').replace(new RegExp(unitStr, 'gi'), '').trim();
  return `${cleaned}${unitStr}`;
};

const calculateGrade = (pct) => {
  if (pct >= 90) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 70) return 'B+';
  if (pct >= 60) return 'B';
  if (pct >= 50) return 'C';
  if (pct >= 35) return 'D';
  return 'Needs Improvement';
};

const getGradeBadgeStyle = (grade) => {
  if (grade === 'A+' || grade === 'A') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (grade === 'B+' || grade === 'B') return 'bg-sky-50 text-sky-700 border-sky-200';
  if (grade === 'C' || grade === 'D') return 'bg-amber-50 text-amber-700 border-amber-200';
  return 'bg-rose-50 text-rose-700 border-rose-200';
};

const getDaysUntil = (dateStr) => {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.round((target - today) / 86400000);
};

// Compress uploaded or captured photo so multiple photos fit safely in localStorage & MongoDB
const compressImageSource = (imgElementOrSrc) =>
  new Promise((resolve, reject) => {
    const processImg = (img) => {
      const maxDim = 680;
      let width = img.videoWidth || img.width;
      let height = img.videoHeight || img.height;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.76));
    };

    if (typeof imgElementOrSrc === 'string') {
      const img = new Image();
      img.onload = () => processImg(img);
      img.onerror = reject;
      img.src = imgElementOrSrc;
    } else {
      processImg(imgElementOrSrc);
    }
  });

const compressImageFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const compressed = await compressImageSource(ev.target.result);
        resolve(compressed);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function App() {
  // Parent Auth State
  const [parent, setParent] = useState(() => {
    const saved = localStorage.getItem(AUTH_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ parentName: '', email: '', password: '', babyName: 'Anuj' });
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // App State
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(DATA_KEY);
      if (!saved) return DEFAULT_STATE;
      const parsed = JSON.parse(saved);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        memories: Array.isArray(parsed.memories) ? parsed.memories : [],
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : DEFAULT_STATE.achievements,
        schoolReports: Array.isArray(parsed.schoolReports) ? parsed.schoolReports : DEFAULT_STATE.schoolReports,
        exams: Array.isArray(parsed.exams) ? parsed.exams : DEFAULT_STATE.exams,
        homeworks: Array.isArray(parsed.homeworks) ? parsed.homeworks : DEFAULT_STATE.homeworks,
        teachers: Array.isArray(parsed.teachers) ? parsed.teachers : DEFAULT_STATE.teachers,
        ptmNotes: Array.isArray(parsed.ptmNotes) ? parsed.ptmNotes : DEFAULT_STATE.ptmNotes,
        timetable: Array.isArray(parsed.timetable) ? parsed.timetable : DEFAULT_STATE.timetable,
        fees: Array.isArray(parsed.fees) ? parsed.fees : DEFAULT_STATE.fees,
        sleepChangedAt: parsed.sleepChangedAt || Date.now() - 20 * 60000,
        lastFeedAt: parsed.lastFeedAt || Date.now() - 35 * 60000,
        lastDiaperAt: parsed.lastDiaperAt || Date.now() - 25 * 60000,
        clothCount: typeof parsed.clothCount === 'number' ? parsed.clothCount : 1,
        disposableCount: typeof parsed.disposableCount === 'number' ? parsed.disposableCount : 0
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [academicSubTab, setAcademicSubTab] = useState('reports');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [unit, setUnit] = useState('F');
  const [feedStage, setFeedStage] = useState('0-6');
  const [diaperStage, setDiaperStage] = useState('0-3');

  // Persistent 10-Minute Auto-Sync Timer
  const [nowTick, setNowTick] = useState(Date.now());
  const [autoPilot, setAutoPilot] = useState(() => {
    const saved = localStorage.getItem(AUTOPILOT_KEY);
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [nextSyncAt, setNextSyncAt] = useState(() => {
    const saved = Number(localStorage.getItem(SYNC_TARGET_KEY));
    if (saved && saved > Date.now()) return saved;
    const initialTarget = Date.now() + 600000;
    localStorage.setItem(SYNC_TARGET_KEY, String(initialTarget));
    return initialTarget;
  });
  const [nextSyncSec, setNextSyncSec] = useState(() =>
    Math.max(0, Math.ceil((nextSyncAt - Date.now()) / 1000))
  );

  // Modals
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSosModal, setShowSosModal] = useState(false);
  const [showCareGuide, setShowCareGuide] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [profileDraft, setProfileDraft] = useState({
    childName: data.childName,
    ageLabel: data.ageLabel,
    weight: data.weight,
    height: data.height,
    doctorName: data.doctorName,
    doctorPhone: data.doctorPhone
  });

  // Live Camera Refs & State
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const isRemoteSyncRef = useRef(false);

  // Forms & Tools
  const [medForm, setMedForm] = useState({
    name: 'Paracetamol Syrup',
    form: 'Syrup (ml)',
    dose: '2.5',
    time: '10:16 PM',
    repeat: 'Every 4 Hours'
  });
  const [feedInput, setFeedInput] = useState('');
  const [growthForm, setGrowthForm] = useState({ weight: '', height: '' });
  const [milestoneForm, setMilestoneForm] = useState({ title: '', month: '' });
  const [vaccineForm, setVaccineForm] = useState({ name: '', due: '' });
  const [memoryForm, setMemoryForm] = useState({
    caption: '',
    ageTag: '',
    date: new Date().toISOString().slice(0, 10),
    imageData: ''
  });
  const [compressingPhoto, setCompressingPhoto] = useState(false);

  // Achievements State
  const [achievementFilter, setAchievementFilter] = useState('ALL');
  const [achievementForm, setAchievementForm] = useState({
    title: '',
    category: 'Baby Firsts',
    ageOrClass: '',
    date: new Date().toISOString().slice(0, 10),
    note: '',
    photoData: ''
  });

  // School Reports & Academics State
  const [standardFilter, setStandardFilter] = useState('ALL');
  const [reportForm, setReportForm] = useState({
    standard: 'Standard 1',
    term: 'Mid-Term / Sem 1',
    academicYear: '2026-27',
    attendance: '94%',
    remarks: '',
    photoData: '',
    subjects: [
      { id: 1, name: 'English', obtained: '88', max: '100' },
      { id: 2, name: 'Mathematics', obtained: '92', max: '100' },
      { id: 3, name: 'Science / EVS', obtained: '85', max: '100' },
      { id: 4, name: 'Gujarati / Hindi', obtained: '84', max: '100' }
    ]
  });
  const [examForm, setExamForm] = useState({
    examName: 'Unit Test',
    subject: '',
    date: offsetDateStr(5),
    syllabus: ''
  });
  const [hwForm, setHwForm] = useState({
    subject: 'Mathematics',
    task: '',
    dueDate: offsetDateStr(1)
  });
  const [teacherForm, setTeacherForm] = useState({
    name: '',
    role: 'Class Teacher',
    phone: ''
  });
  const [ptmForm, setPtmForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    teacherName: '',
    feedback: ''
  });
  const [ttForm, setTtForm] = useState({
    day: 'Monday',
    time: '09:00 AM - 12:00 PM',
    activity: ''
  });
  const [feeForm, setFeeForm] = useState({
    title: '',
    amount: '',
    dueDate: offsetDateStr(10),
    paid: false,
    receiptData: ''
  });

  const [listening, setListening] = useState(false);
  const [cryScanning, setCryScanning] = useState(false);
  const [cryMatch, setCryMatch] = useState(null);
  const [tempAlert, setTempAlert] = useState(null);

  // ==================== MONGODB MULTI-DEVICE AUTO-PUSH & AUTO-PULL ====================
  useEffect(() => {
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(data));
    } catch {
      alert('Local storage limit reached! Delete an older photo to free space.');
    }

    if (!parent?.email) return;
    if (isRemoteSyncRef.current) {
      isRemoteSyncRef.current = false;
      return;
    }

    fetch(`${API_URL}/sync/${encodeURIComponent(parent.email)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dashboardData: data })
    }).catch(() => {});
  }, [data, parent]);

  useEffect(() => {
    if (!parent?.email) return;

    const pullRemoteData = async () => {
      try {
        const res = await fetch(`${API_URL}/sync/${encodeURIComponent(parent.email)}`);
        if (!res.ok) return;
        const { data: remoteData } = await res.json();
        if (remoteData && JSON.stringify(remoteData) !== JSON.stringify(data)) {
          isRemoteSyncRef.current = true;
          setData((prev) => ({ ...prev, ...remoteData }));
        }
      } catch {
        // Ignore offline error; localStorage still works
      }
    };

    pullRemoteData();
    const interval = setInterval(pullRemoteData, 5000);
    return () => clearInterval(interval);
  }, [parent, data]);

  useEffect(() => {
    localStorage.setItem(AUTOPILOT_KEY, JSON.stringify(autoPilot));
  }, [autoPilot]);

  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (cameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraOpen]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const openCamera = async () => {
    setCameraError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Live camera not supported in this browser. Use "Gallery" instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      });
      streamRef.current = stream;
      setCameraOpen(true);
    } catch {
      setCameraError('Camera permission denied or camera not found.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  };

  const captureLivePhoto = async () => {
    if (!videoRef.current) return;
    setCompressingPhoto(true);
    try {
      const capturedDataUrl = await compressImageSource(videoRef.current);
      setMemoryForm((prev) => ({ ...prev, imageData: capturedDataUrl }));
      stopCamera();
    } catch {
      setCameraError('Failed to capture photo.');
    }
    setCompressingPhoto(false);
  };

  // Built-in Alarm Beep Sound
  const playAlertSound = (type) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const beeps = type === 'high' ? [880, 1100, 880, 1100] : [520, 420, 520];
      beeps.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type === 'high' ? 'square' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.25);
        gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.25);
        osc.stop(ctx.currentTime + i * 0.25 + 0.2);
      });
    } catch (err) {
      console.error('Audio blocked:', err);
    }
  };

  // Helpers
  const latestTemp = data.temps[data.temps.length - 1];
  const formatTemp = (f) => (unit === 'F' ? `${f.toFixed(1)}°F` : `${(((f - 32) * 5) / 9).toFixed(1)}°C`);

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const formatDurationMins = (ms) => {
    const totalMins = Math.max(0, Math.floor(ms / 60000));
    const hrs = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
  };

  // Live Sleep, Feed & Diaper Countdown Calculations
  const sleepElapsedText = formatDurationMins(nowTick - (data.sleepChangedAt || nowTick));

  const feedElapsedMins = Math.max(0, Math.floor((nowTick - (data.lastFeedAt || nowTick)) / 60000));
  const feedRemainingMins = 150 - feedElapsedMins;
  const nextFeedLabel =
    feedRemainingMins <= 0
      ? 'Feed Due Now!'
      : `Next in ${formatDurationMins(feedRemainingMins * 60000)}`;

  const diaperLower = String(data.diaperStatus || '').toLowerCase();
  const isAirTime = diaperLower.includes('air time');
  const isClothCurrent = diaperLower.includes('cloth');
  const diaperCycleMins = isAirTime ? 15 : isClothCurrent ? 60 : 180;
  const diaperElapsedMins = Math.max(0, Math.floor((nowTick - (data.lastDiaperAt || nowTick)) / 60000));
  const diaperRemainingMins = diaperCycleMins - diaperElapsedMins;
  const isDiaperDue = data.alerts.diaper && diaperRemainingMins <= 0;
  const nextDiaperLabel =
    diaperRemainingMins <= 0
      ? isAirTime ? 'Air Time Done!' : 'Check Now!'
      : isAirTime
      ? `Air left: ${diaperRemainingMins}m`
      : `Check in ${formatDurationMins(diaperRemainingMins * 60000)}`;

  // Fever Care Guide Report Layout & Download
  const getFeverGuideText = () => {
    const reading = formatTemp(latestTemp.val);
    const now = new Date().toLocaleString('en-IN');
    return `=========================================================
   PEDIATRIC HIGH FEVER CARE GUIDE (${data.childName})
   Current Reading: ${reading} | Generated: ${now}
=========================================================

1. IMMEDIATE STEPS (TURANT SHU KARVU):
   - Halka garmaish vala (lukewarm) pani thi 10-15 minute sponging karo.
   - Baby ne halka ane khulla cotton na kapda paheravo.
   - Hydration: Dar thodi vare breastmilk, formula, pani ke ORS aapo.
   - Room ni hawa ujaas (ventilation) chalu rakho.

2. AVOID (SHU NA KARVU):
   - Baraf ke ekdam thanda pani thi sponging bilkul na karso.
   - Vadhare garam dhabda ke sweater na odhadso.
   - Doctor ni salah vagar koi pan dawa (medicine) na aapo.

3. WHEN TO VISIT DOCTOR IMMEDIATELY (RED FLAGS):
   - Baby ni umar 3 mahina thi ochi hoy ane temp 100.4°F+ hoy.
   - Baby khub sust dekhaay, dudh na piye, ke satat radya kare.
   - Tav 24 kalak thi vadhare samay sudhi rahe.
=========================================================`;
  };

  const downloadFeverGuide = () => {
    const blob = new Blob([getFeverGuideText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.childName}_Fever_Care_Guide.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const addTempReading = (val) => {
    const status = val >= 100.4 ? 'HIGH FEVER SPIKE' : val <= 96.8 ? 'LOW TEMP DROP' : 'NORMAL RANGE';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (data.alerts.temp) {
      if (val >= 100.4) {
        playAlertSound('high');
        setTempAlert({
          type: 'high',
          title: `HIGH FEVER ALERT (${formatTemp(val)})`,
          msg: `${data.childName}'s temperature is above normal! Check immediately or tap SOS to call ${data.doctorName}.`
        });
      } else if (val <= 96.8) {
        playAlertSound('low');
        setTempAlert({
          type: 'low',
          title: `LOW TEMPERATURE ALERT (${formatTemp(val)})`,
          msg: `${data.childName}'s temperature dropped below normal! Keep the baby warm and monitor closely.`
        });
      } else {
        setTempAlert(null);
      }
    }

    setData((prev) => ({
      ...prev,
      temps: [...prev.temps.slice(-7), { id: Date.now(), val, status, time }],
      logs: [{ id: Date.now(), text: `Temperature synced: ${val}°F (${status})`, time, type: 'Temp' }, ...prev.logs]
    }));
  };

  useEffect(() => {
    if (!autoPilot || !parent) return;

    const tick = () => {
      const remaining = Math.ceil((nextSyncAt - Date.now()) / 1000);
      if (remaining <= 0) {
        const randomTemp = Number((97.8 + Math.random() * 1.6).toFixed(1));
        addTempReading(randomTemp);
        const newTarget = Date.now() + 600000;
        localStorage.setItem(SYNC_TARGET_KEY, String(newTarget));
        setNextSyncAt(newTarget);
        setNextSyncSec(600);
      } else {
        setNextSyncSec(remaining);
      }
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [autoPilot, parent, nextSyncAt, data.alerts.temp]);

  // MongoDB Auth Handler
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!authForm.email || !authForm.password) {
      setAuthError('Please enter email and password.');
      return;
    }

    setAuthLoading(true);
    try {
      if (authMode === 'signup') {
        if (!authForm.parentName) {
          setAuthLoading(false);
          return setAuthError('Please enter Parent Name.');
        }
        const initial = { ...DEFAULT_STATE, childName: authForm.babyName || 'Anuj' };
        const res = await fetch(`${API_URL}/auth/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...authForm, initialData: initial })
        });
        const result = await res.json();
        if (!res.ok) {
          setAuthLoading(false);
          return setAuthError(result.message || 'Sign up failed.');
        }

        localStorage.setItem(AUTH_KEY, JSON.stringify(result.user));
        setParent(result.user);
        if (result.data) {
          isRemoteSyncRef.current = true;
          setData({ ...DEFAULT_STATE, ...result.data });
        }
      } else {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: authForm.email, password: authForm.password })
        });
        const result = await res.json();
        if (!res.ok) {
          setAuthLoading(false);
          return setAuthError(result.message || 'Invalid credentials.');
        }

        localStorage.setItem(AUTH_KEY, JSON.stringify(result.user));
        setParent(result.user);
        if (result.data) {
          isRemoteSyncRef.current = true;
          setData({ ...DEFAULT_STATE, ...result.data });
        }
      }
    } catch {
      setAuthError('Cannot reach Sync Server (http://localhost:5000). Start MongoDB & node server.js!');
    }
    setAuthLoading(false);
  };

  const handleLogout = () => {
    stopCamera();
    localStorage.removeItem(AUTH_KEY);
    setParent(null);
  };

  // Profile Save
  const openProfileEdit = () => {
    setProfileDraft({
      childName: data.childName,
      ageLabel: data.ageLabel,
      weight: String(data.weight).replace(/kg/gi, '').trim(),
      height: String(data.height).replace(/cm/gi, '').trim(),
      doctorName: data.doctorName,
      doctorPhone: data.doctorPhone
    });
    setShowProfileModal(true);
  };

  const saveProfileEdit = (e) => {
    e.preventDefault();
    setData((prev) => ({ ...prev, ...profileDraft }));
    setShowProfileModal(false);
  };

  const toggleSleepState = () => {
    const nextState = data.sleepState === 'Awake' ? 'Sleeping' : 'Awake';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setData((prev) => ({
      ...prev,
      sleepState: nextState,
      sleepChangedAt: Date.now(),
      logs: [{ id: Date.now(), text: `Sleep state changed to ${nextState}`, time, type: 'Sleep' }, ...prev.logs]
    }));
    setNowTick(Date.now());
  };

  const addMedicine = (e) => {
    e.preventDefault();
    if (!medForm.name) return;
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setData((prev) => ({
      ...prev,
      medicines: [...prev.medicines, { id: Date.now(), ...medForm, dose: `${medForm.dose} ml`, done: false }],
      logs: [{ id: Date.now(), text: `Medicine scheduled: ${medForm.name} (${medForm.dose} ml)`, time: timeNow, type: 'Med' }, ...prev.logs]
    }));
    setMedForm({ ...medForm, name: '' });
  };

  const addFeedLog = (customText) => {
    const text = customText || feedInput;
    if (!text) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setData((prev) => ({
      ...prev,
      lastFeed: text,
      lastFeedAt: Date.now(),
      feedsCount: prev.feedsCount + 1,
      logs: [{ id: Date.now(), text: `Feed logged: ${text}`, time, type: 'Feed' }, ...prev.logs]
    }));
    setFeedInput('');
    setNowTick(Date.now());
  };

  // Smart Diaper & Langot Logger
  const logDiaper = (kind, note = '') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const isCloth = kind.toLowerCase().includes('cloth');
    const isDisposable = kind.toLowerCase().includes('disposable');
    const fullLabel = note ? `${kind} (${note})` : kind;

    setData((prev) => ({
      ...prev,
      diapersCount: isCloth || isDisposable ? prev.diapersCount + 1 : prev.diapersCount,
      clothCount: isCloth ? (prev.clothCount || 0) + 1 : prev.clothCount || 0,
      disposableCount: isDisposable ? (prev.disposableCount || 0) + 1 : prev.disposableCount || 0,
      diaperStatus: fullLabel,
      lastDiaperAt: Date.now(),
      logs: [{ id: Date.now(), text: `Diaper care: ${fullLabel}`, time, type: 'Diaper' }, ...prev.logs]
    }));
    setNowTick(Date.now());
  };

  const addGrowthEntry = (e) => {
    e.preventDefault();
    if (!growthForm.weight || !growthForm.height) return;
    const date = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setData((prev) => ({
      ...prev,
      weight: growthForm.weight,
      height: growthForm.height,
      growthHistory: [{ id: Date.now(), date, weight: growthForm.weight, height: growthForm.height }, ...prev.growthHistory],
      logs: [{ id: Date.now(), text: `Growth logged: ${growthForm.weight}kg / ${growthForm.height}cm`, time, type: 'Growth' }, ...prev.logs]
    }));
    setGrowthForm({ weight: '', height: '' });
  };

  const addCustomMilestone = (e) => {
    e.preventDefault();
    if (!milestoneForm.title.trim()) return;
    setData((prev) => ({
      ...prev,
      milestones: [
        ...prev.milestones,
        { id: Date.now(), title: milestoneForm.title.trim(), month: Number(milestoneForm.month) || 1, done: false, achievedDate: null }
      ]
    }));
    setMilestoneForm({ title: '', month: '' });
  };

  const toggleMilestone = (id) => {
    const today = new Date().toLocaleDateString();
    setData((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === id ? { ...m, done: !m.done, achievedDate: !m.done ? today : null } : m
      )
    }));
  };

  const addCustomVaccine = (e) => {
    e.preventDefault();
    if (!vaccineForm.name.trim()) return;
    const label = vaccineForm.due.trim()
      ? `${vaccineForm.name.trim()} (${vaccineForm.due.trim()})`
      : vaccineForm.name.trim();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setData((prev) => ({
      ...prev,
      vaccines: [...prev.vaccines, { id: Date.now(), name: label, done: false }],
      logs: [{ id: Date.now(), text: `Vaccine added: ${label}`, time, type: 'Vaccine' }, ...prev.logs]
    }));
    setVaccineForm({ name: '', due: '' });
  };

  // Memories Photo Upload & Save Handlers
  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCompressingPhoto(true);
    setCameraError('');
    try {
      const compressed = await compressImageFile(file);
      setMemoryForm((prev) => ({ ...prev, imageData: compressed }));
    } catch {
      alert('Could not read image file.');
    }
    setCompressingPhoto(false);
    e.target.value = '';
  };

  const handleSaveMemory = (e) => {
    e.preventDefault();
    if (!memoryForm.imageData) {
      alert('Please click or choose a baby photo first!');
      return;
    }
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newItem = {
      id: Date.now(),
      caption: memoryForm.caption.trim() || `${data.childName}'s Sweet Memory`,
      ageTag: memoryForm.ageTag.trim() || data.ageLabel,
      date: memoryForm.date || new Date().toLocaleDateString(),
      imageData: memoryForm.imageData
    };
    setData((prev) => ({
      ...prev,
      memories: [newItem, ...prev.memories],
      logs: [{ id: Date.now(), text: `Memory photo added: "${newItem.caption}"`, time, type: 'Memory' }, ...prev.logs]
    }));
    setMemoryForm({
      caption: '',
      ageTag: '',
      date: new Date().toISOString().slice(0, 10),
      imageData: ''
    });
  };

  const deleteMemory = (id) => {
    setData((prev) => ({
      ...prev,
      memories: prev.memories.filter((m) => m.id !== id)
    }));
    if (selectedMemory?.id === id) setSelectedMemory(null);
  };

  // ==================== BABY ACHIEVEMENTS HANDLERS ====================
  const handleAchievementPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setAchievementForm((prev) => ({ ...prev, photoData: compressed }));
    } catch {
      alert('Could not process certificate/trophy photo.');
    }
    e.target.value = '';
  };

  const handleAddAchievement = (e) => {
    e.preventDefault();
    if (!achievementForm.title.trim()) {
      alert('Please enter an achievement title!');
      return;
    }
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newAch = {
      id: Date.now(),
      title: achievementForm.title.trim(),
      category: achievementForm.category,
      ageOrClass: achievementForm.ageOrClass.trim() || data.ageLabel,
      date: achievementForm.date || new Date().toISOString().slice(0, 10),
      note: achievementForm.note.trim() || 'Special proud moment!',
      photoData: achievementForm.photoData
    };
    setData((prev) => ({
      ...prev,
      achievements: [newAch, ...prev.achievements],
      logs: [
        { id: Date.now(), text: `Achievement unlocked: "${newAch.title}" (${newAch.category})`, time, type: 'Achievement' },
        ...prev.logs
      ]
    }));
    setAchievementForm({
      title: '',
      category: 'Baby Firsts',
      ageOrClass: '',
      date: new Date().toISOString().slice(0, 10),
      note: '',
      photoData: ''
    });
  };

  const handleQuickBadge = (badge) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newAch = {
      id: Date.now(),
      title: badge.title,
      category: badge.category,
      ageOrClass: data.ageLabel,
      date: new Date().toISOString().slice(0, 10),
      note: badge.note,
      photoData: ''
    };
    setData((prev) => ({
      ...prev,
      achievements: [newAch, ...prev.achievements],
      logs: [
        { id: Date.now(), text: `Badge unlocked: "${newAch.title}"`, time, type: 'Achievement' },
        ...prev.logs
      ]
    }));
  };

  const deleteAchievement = (id) => {
    setData((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id)
    }));
  };

  // ==================== SCHOOL REPORTS & ACADEMICS HANDLERS ====================
  const updateReportSubject = (id, field, value) => {
    setReportForm((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    }));
  };

  const addReportSubjectRow = () => {
    setReportForm((prev) => ({
      ...prev,
      subjects: [...prev.subjects, { id: Date.now(), name: '', obtained: '', max: '100' }]
    }));
  };

  const removeReportSubjectRow = (id) => {
    if (reportForm.subjects.length <= 1) return;
    setReportForm((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((s) => s.id !== id)
    }));
  };

  const handleReportPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setReportForm((prev) => ({ ...prev, photoData: compressed }));
    } catch {
      alert('Could not process report photo.');
    }
    e.target.value = '';
  };

  const handleAddSchoolReport = (e) => {
    e.preventDefault();
    const validSubjects = reportForm.subjects
      .filter((s) => s.name.trim())
      .map((s) => ({
        id: s.id,
        name: s.name.trim(),
        obtained: Number(s.obtained) || 0,
        max: Math.max(1, Number(s.max) || 100)
      }));

    if (validSubjects.length === 0) {
      alert('Please enter at least one subject name.');
      return;
    }

    const totalObtained = validSubjects.reduce((sum, s) => sum + s.obtained, 0);
    const totalMax = validSubjects.reduce((sum, s) => sum + s.max, 0);
    const pctNum = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;
    const percentage = pctNum.toFixed(1);
    const grade = calculateGrade(pctNum);
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newReport = {
      id: Date.now(),
      standard: reportForm.standard,
      term: reportForm.term.trim() || 'Annual Exam',
      academicYear: reportForm.academicYear.trim() || '2026-27',
      attendance: reportForm.attendance.trim() || '95%',
      remarks: reportForm.remarks.trim() || 'Good academic progress.',
      subjects: validSubjects,
      totalObtained,
      totalMax,
      percentage,
      grade,
      photoData: reportForm.photoData
    };

    setData((prev) => ({
      ...prev,
      schoolReports: [newReport, ...prev.schoolReports],
      logs: [
        { id: Date.now(), text: `School Report added: ${newReport.standard} (${newReport.percentage}% • Grade ${newReport.grade})`, time, type: 'School' },
        ...prev.logs
      ]
    }));

    setReportForm((prev) => ({
      ...prev,
      remarks: '',
      photoData: ''
    }));
  };

  const deleteSchoolReport = (id) => {
    setData((prev) => ({
      ...prev,
      schoolReports: prev.schoolReports.filter((r) => r.id !== id)
    }));
  };

  const downloadSchoolReportTxt = (rep) => {
    const lines = rep.subjects
      .map((s) => `   - ${s.name.padEnd(24, ' ')}: ${s.obtained} / ${s.max}`)
      .join('\n');
    const txt = `=========================================================
   STUDENT ACADEMIC REPORT CARD (${data.childName})
   Standard: ${rep.standard} | Term: ${rep.term} (${rep.academicYear})
=========================================================

SUBJECT-WISE MARKS:
${lines}

---------------------------------------------------------
   Total Marks : ${rep.totalObtained} / ${rep.totalMax}
   Percentage  : ${rep.percentage}%
   Final Grade : ${rep.grade}
   Attendance  : ${rep.attendance}
---------------------------------------------------------
   Teacher's Remarks: ${rep.remarks}
=========================================================`;

    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.childName}_${rep.standard.replace(/\s+/g, '_')}_Report.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sortedAddedReports = [...data.schoolReports].sort((a, b) => {
    const idxA = ALL_STANDARDS.indexOf(a.standard);
    const idxB = ALL_STANDARDS.indexOf(b.standard);
    return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
  });

  const downloadAllStandardsMasterTxt = () => {
    if (sortedAddedReports.length === 0) {
      alert('No reports added yet to export.');
      return;
    }
    const rows = sortedAddedReports
      .map(
        (r) =>
          `${r.standard.padEnd(20, ' ')} | ${`${r.term} (${r.academicYear})`.slice(0, 22).padEnd(22, ' ')} | ${`${r.totalObtained}/${r.totalMax}`.padEnd(11, ' ')} | ${`${r.percentage}%`.padEnd(7, ' ')} | ${r.grade}`
      )
      .join('\n');

    const totalObt = sortedAddedReports.reduce((acc, r) => acc + r.totalObtained, 0);
    const totalMax = sortedAddedReports.reduce((acc, r) => acc + r.totalMax, 0);
    const overallPct = totalMax > 0 ? ((totalObt / totalMax) * 100).toFixed(1) : '0.0';
    const overallGrade = totalMax > 0 ? calculateGrade(Number(overallPct)) : '—';

    const txt = `===========================================================================
   CONSOLIDATED ACADEMIC GRADE REPORT (${data.childName})
   Generated: ${new Date().toLocaleString('en-IN')}
===========================================================================
STANDARD             | EXAM / YEAR            | MARKS       | PCT     | GRADE
---------------------------------------------------------------------------
${rows}
===========================================================================
   OVERALL CUMULATIVE (${sortedAddedReports.length} Reports): ${totalObt} / ${totalMax} | Average: ${overallPct}% | Grade: ${overallGrade}
===========================================================================`;

    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.childName}_Consolidated_Grade_Report.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Exam Timetable Handlers
  const handleAddExam = (e) => {
    e.preventDefault();
    if (!examForm.subject.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newExam = {
      id: Date.now(),
      examName: examForm.examName.trim() || 'Exam',
      subject: examForm.subject.trim(),
      date: examForm.date,
      syllabus: examForm.syllabus.trim() || 'Full syllabus'
    };
    setData((prev) => ({
      ...prev,
      exams: [...prev.exams, newExam].sort((a, b) => a.date.localeCompare(b.date)),
      logs: [{ id: Date.now(), text: `Exam scheduled: ${newExam.subject} on ${newExam.date}`, time, type: 'Exam' }, ...prev.logs]
    }));
    setExamForm({ ...examForm, subject: '', syllabus: '' });
  };

  const deleteExam = (id) => {
    setData((prev) => ({ ...prev, exams: prev.exams.filter((x) => x.id !== id) }));
  };

  // Homework Handlers
  const handleAddHomework = (e) => {
    e.preventDefault();
    if (!hwForm.task.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newHw = {
      id: Date.now(),
      subject: hwForm.subject.trim() || 'General',
      task: hwForm.task.trim(),
      dueDate: hwForm.dueDate,
      done: false
    };
    setData((prev) => ({
      ...prev,
      homeworks: [newHw, ...prev.homeworks],
      logs: [{ id: Date.now(), text: `Homework added (${newHw.subject}): ${newHw.task}`, time, type: 'Homework' }, ...prev.logs]
    }));
    setHwForm({ ...hwForm, task: '' });
  };

  const toggleHomework = (id) => {
    setData((prev) => ({
      ...prev,
      homeworks: prev.homeworks.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
    }));
  };

  const deleteHomework = (id) => {
    setData((prev) => ({ ...prev, homeworks: prev.homeworks.filter((h) => h.id !== id) }));
  };

  // Teacher & PTM Handlers
  const handleAddTeacher = (e) => {
    e.preventDefault();
    if (!teacherForm.name.trim()) return;
    setData((prev) => ({
      ...prev,
      teachers: [
        ...prev.teachers,
        {
          id: Date.now(),
          name: teacherForm.name.trim(),
          role: teacherForm.role.trim() || 'Teacher',
          phone: teacherForm.phone.trim() || '+919800000000'
        }
      ]
    }));
    setTeacherForm({ name: '', role: 'Class Teacher', phone: '' });
  };

  const deleteTeacher = (id) => {
    setData((prev) => ({ ...prev, teachers: prev.teachers.filter((t) => t.id !== id) }));
  };

  const handleAddPtmNote = (e) => {
    e.preventDefault();
    if (!ptmForm.feedback.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const note = {
      id: Date.now(),
      date: ptmForm.date,
      teacherName: ptmForm.teacherName.trim() || 'Class Teacher',
      feedback: ptmForm.feedback.trim()
    };
    setData((prev) => ({
      ...prev,
      ptmNotes: [note, ...prev.ptmNotes],
      logs: [{ id: Date.now(), text: `PTM Note saved (${note.teacherName})`, time, type: 'PTM' }, ...prev.logs]
    }));
    setPtmForm({ ...ptmForm, feedback: '' });
  };

  const deletePtmNote = (id) => {
    setData((prev) => ({ ...prev, ptmNotes: prev.ptmNotes.filter((p) => p.id !== id) }));
  };

  // Weekly Timetable & Fee Handlers
  const handleAddTimetable = (e) => {
    e.preventDefault();
    if (!ttForm.activity.trim()) return;
    setData((prev) => ({
      ...prev,
      timetable: [
        ...prev.timetable,
        { id: Date.now(), day: ttForm.day, time: ttForm.time.trim(), activity: ttForm.activity.trim() }
      ]
    }));
    setTtForm({ ...ttForm, activity: '' });
  };

  const deleteTimetable = (id) => {
    setData((prev) => ({ ...prev, timetable: prev.timetable.filter((t) => t.id !== id) }));
  };

  const handleFeeReceiptUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setFeeForm((prev) => ({ ...prev, receiptData: compressed }));
    } catch {
      alert('Could not process receipt image.');
    }
    e.target.value = '';
  };

  const handleAddFee = (e) => {
    e.preventDefault();
    if (!feeForm.title.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newFee = {
      id: Date.now(),
      title: feeForm.title.trim(),
      amount: feeForm.amount.trim() || '0',
      dueDate: feeForm.dueDate,
      paid: feeForm.paid,
      receiptData: feeForm.receiptData
    };
    setData((prev) => ({
      ...prev,
      fees: [newFee, ...prev.fees],
      logs: [{ id: Date.now(), text: `Fee record added: ${newFee.title} (₹${newFee.amount})`, time, type: 'Fees' }, ...prev.logs]
    }));
    setFeeForm({ title: '', amount: '', dueDate: offsetDateStr(10), paid: false, receiptData: '' });
  };

  const toggleFeePaid = (id) => {
    setData((prev) => ({
      ...prev,
      fees: prev.fees.map((f) => (f.id === id ? { ...f, paid: !f.paid } : f))
    }));
  };

  const deleteFee = (id) => {
    setData((prev) => ({ ...prev, fees: prev.fees.filter((f) => f.id !== id) }));
  };

  const startVoiceLog = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return alert('Use Chrome for Voice Logging.');
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    setListening(true);
    rec.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      const lower = spoken.toLowerCase();
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setData((prev) => {
        const updated = {
          ...prev,
          logs: [{ id: Date.now(), text: `Voice: "${spoken}"`, time, type: 'Voice' }, ...prev.logs]
        };

        if (lower.includes('sleep') || lower.includes('sui') || lower.includes('nap')) {
          updated.sleepState = 'Sleeping';
          updated.sleepChangedAt = Date.now();
        } else if (lower.includes('awake') || lower.includes('woke') || lower.includes('wake') || lower.includes('uthi')) {
          updated.sleepState = 'Awake';
          updated.sleepChangedAt = Date.now();
        }

        if (
          lower.includes('milk') || lower.includes('feed') || lower.includes('fed') ||
          lower.includes('breast') || lower.includes('khichdi') || lower.includes('dudh')
        ) {
          updated.lastFeed = spoken;
          updated.lastFeedAt = Date.now();
          updated.feedsCount = prev.feedsCount + 1;
        }

        if (lower.includes('diaper') || lower.includes('langot')) {
          const isCloth = lower.includes('langot');
          updated.diapersCount = prev.diapersCount + 1;
          updated.clothCount = isCloth ? (prev.clothCount || 0) + 1 : prev.clothCount || 0;
          updated.disposableCount = !isCloth ? (prev.disposableCount || 0) + 1 : prev.disposableCount || 0;
          updated.diaperStatus = isCloth ? 'Cloth Langot' : 'Disposable Diaper';
          updated.lastDiaperAt = Date.now();
        }

        return updated;
      });
      setNowTick(Date.now());
      setListening(false);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  // ==================== PARENT LOGIN SCREEN ====================
  if (!parent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-sky-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-3xl shadow-2xl border border-indigo-100 p-6 sm:p-7 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-indigo-600 to-sky-500 text-white flex items-center justify-center shadow-lg">
              <HeartPulse className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">KiddoCare</h1>
            <p className="text-xs font-semibold text-indigo-600">Smart Pediatric & Student Care • Multi-Device Sync</p>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl text-sm font-semibold">
            <button
              onClick={() => { setAuthMode('login'); setAuthError(''); }}
              className={`w-1/2 py-2 rounded-lg transition ${authMode === 'login' ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-500'}`}
            >
              Parent Login
            </button>
            <button
              onClick={() => { setAuthMode('signup'); setAuthError(''); }}
              className={`w-1/2 py-2 rounded-lg transition ${authMode === 'signup' ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-500'}`}
            >
              New Parent Sign Up
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-3.5">
            {authMode === 'signup' && (
              <>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    placeholder="Parent Full Name"
                    value={authForm.parentName}
                    onChange={(e) => setAuthForm({ ...authForm, parentName: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div className="relative">
                  <Baby className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    placeholder="Child's Name (e.g. Anuj)"
                    value={authForm.babyName}
                    onChange={(e) => setAuthForm({ ...authForm, babyName: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </>
            )}

            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                placeholder="Parent Email (Same on all devices)"
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600"
              />
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                placeholder="Password"
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-600"
              />
            </div>

            {authError && <p className="text-xs text-red-600 font-medium">{authError}</p>}

            <button
              disabled={authLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white font-bold text-sm shadow-md transition disabled:opacity-60"
            >
              {authLoading
                ? 'Connecting to MongoDB...'
                : authMode === 'login'
                ? 'Login & Sync Devices'
                : 'Create Synced Account'}
            </button>
          </form>

          <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-xs text-sky-950 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <strong>Multi-Device Cloud Sync:</strong><br />
              Sign up once, then login with the same email & password on any phone or laptop to sync data via MongoDB.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== MAIN DASHBOARD ====================
  const vaccinesDone = data.vaccines.filter((v) => v.done).length;
  const vaccinePct = data.vaccines.length ? Math.round((vaccinesDone / data.vaccines.length) * 100) : 0;
  const milestonesDone = data.milestones.filter((m) => m.done).length;
  const milestonePct = data.milestones.length ? Math.round((milestonesDone / data.milestones.length) * 100) : 0;
  const currentGuide = FEEDING_GUIDES[feedStage];
  const currentDiaperGuide = DIAPER_GUIDES[diaperStage];

  const filteredReports =
    standardFilter === 'ALL'
      ? sortedAddedReports
      : sortedAddedReports.filter((r) => r.standard === standardFilter);

  const filteredAchievements =
    achievementFilter === 'ALL'
      ? data.achievements
      : data.achievements.filter((a) => a.category === achievementFilter);

  const pendingHomeworkCount = data.homeworks.filter((h) => !h.done).length;

  const cumulativeObtained = sortedAddedReports.reduce((sum, r) => sum + (Number(r.totalObtained) || 0), 0);
  const cumulativeMax = sortedAddedReports.reduce((sum, r) => sum + (Number(r.totalMax) || 0), 0);
  const cumulativePct = cumulativeMax > 0 ? ((cumulativeObtained / cumulativeMax) * 100).toFixed(1) : '0.0';
  const cumulativeGrade = cumulativeMax > 0 ? calculateGrade(Number(cumulativePct)) : '—';

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', short: 'Home', icon: LayoutDashboard },
    { id: 'school', label: `School & Academics (${data.schoolReports.length})`, short: 'School', icon: GraduationCap },
    { id: 'achievements', label: `Achievements (${data.achievements.length})`, short: 'Awards', icon: Trophy },
    { id: 'memories', label: `Memories (${data.memories.length})`, short: 'Photos', icon: Camera },
    { id: 'cry', label: 'Cry Translator', short: 'Cry AI', icon: Volume2 },
    { id: 'milestones', label: 'Growth & Milestones', short: 'Growth', icon: Star },
    { id: 'logs', label: `Daily Logs (${data.logs.length})`, short: 'Logs', icon: Clock },
    { id: 'vaccines', label: `Vaccinations (${vaccinesDone}/${data.vaccines.length})`, short: 'Vaccines', icon: Syringe }
  ];

  const handleSelectTab = (id) => {
    if (cameraOpen) stopCamera();
    setActiveTab(id);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen print:min-h-0 bg-slate-100 print:bg-white text-slate-800 flex flex-col md:flex-row print:block">
      {/* ==================== PRINT STYLES FOR PERFECT DOCTOR PDF ==================== */}
      <style>{`
        @media print {
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          @page {
            size: A4;
            margin: 10mm;
          }
          html, body {
            height: auto !important;
            overflow: visible !important;
            background: #ffffff !important;
          }
        }
      `}</style>

      {/* ==================== MOBILE TOP HEADER (< md) ==================== */}
      <div className="md:hidden bg-indigo-950 text-white sticky top-0 z-30 shadow-md print:hidden">
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 text-white flex items-center justify-center shrink-0">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-extrabold text-base leading-tight">KiddoCare</h1>
              <button
                onClick={openProfileEdit}
                className="text-[11px] text-sky-300 font-medium truncate flex items-center gap-1"
              >
                {data.childName} ({data.ageLabel}) <Edit3 className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setShowSosModal(true)}
              className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white font-extrabold text-[11px] flex items-center gap-1"
            >
              <PhoneCall className="w-3.5 h-3.5" /> SOS
            </button>
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="p-2 rounded-lg bg-indigo-900 text-indigo-100"
              aria-label="Toggle Menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="px-3.5 pb-4 pt-2 border-t border-indigo-900 space-y-3 bg-indigo-950">
            <div className="bg-indigo-900/70 rounded-xl p-2.5 flex items-center justify-between text-xs">
              <span>{cleanUnit(data.weight, 'kg')} • {cleanUnit(data.height, 'cm')}</span>
              <button
                onClick={() => { setMobileNavOpen(false); openProfileEdit(); }}
                className="text-sky-300 font-bold underline"
              >
                Edit Profile
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => handleSelectTab(id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-left ${
                    activeTab === id ? 'bg-sky-600 text-white' : 'bg-indigo-900/60 text-indigo-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-indigo-900 text-xs">
              <span className="text-indigo-200 truncate">Hi, {parent.parentName}</span>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-200 font-bold flex items-center gap-1 shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ==================== DESKTOP STICKY LEFT SIDEBAR (md+) ==================== */}
      <aside className="hidden md:flex md:w-64 md:sticky md:top-0 md:h-screen md:overflow-y-auto bg-indigo-950 text-white flex-col justify-between shrink-0 print:hidden">
        <div className="p-5 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 text-white flex items-center justify-center shadow-md">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg leading-tight tracking-tight">KiddoCare</h1>
              <p className="text-[11px] text-sky-300 font-medium">Child & School Monitor</p>
            </div>
          </div>

          <div className="bg-indigo-900/70 border border-indigo-800 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-white">{data.childName}</span>
              <button
                onClick={openProfileEdit}
                className="text-[11px] bg-indigo-800 hover:bg-indigo-700 text-sky-200 px-2 py-0.5 rounded-md flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            <p className="text-xs text-indigo-200">{data.ageLabel} • {cleanUnit(data.weight, 'kg')} • {cleanUnit(data.height, 'cm')}</p>
            <div className="text-[10px] bg-sky-500/20 text-sky-200 px-2.5 py-1 rounded-lg">
              0-1 Yr Rule: Cloth langot preferred
            </div>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleSelectTab(id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  activeTab === id
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'text-indigo-200 hover:bg-indigo-900 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-5 border-t border-indigo-900 space-y-3">
          <button
            onClick={() => setShowSosModal(true)}
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
          >
            <PhoneCall className="w-4 h-4" /> Emergency Doctor SOS
          </button>
          <div className="flex items-center justify-between text-xs text-indigo-200 pt-1">
            <span className="truncate font-medium">Hi, {parent.parentName}</span>
            <button
              onClick={handleLogout}
              className="text-rose-300 hover:text-rose-200 font-semibold flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* ==================== RIGHT MAIN WORKSPACE ==================== */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-clip pb-20 md:pb-10 print:pb-0">
        {/* PRINT-ONLY OFFICIAL DOCTOR REPORT HEADER */}
        <div className="hidden print:flex items-center justify-between border-b-2 border-indigo-900 pb-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-slate-900">KiddoCare — Pediatric Clinical Report</h1>
              <p className="text-xs text-slate-600">
                Patient: <strong>{data.childName}</strong> ({data.ageLabel}) • Weight: <strong>{cleanUnit(data.weight, 'kg')}</strong> • Height: <strong>{cleanUnit(data.height, 'cm')}</strong>
              </p>
            </div>
          </div>
          <div className="text-right text-xs text-slate-600">
            <p className="font-bold text-indigo-800">{data.doctorName}</p>
            <p>Generated: {new Date().toLocaleString('en-IN')}</p>
          </div>
        </div>

        <header className="bg-white border-b border-slate-200 px-3 sm:px-5 py-2.5 sm:py-3.5 md:sticky md:top-0 z-10 print:hidden">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold">
              <button
                onClick={startVoiceLog}
                title='Try saying: "Baby sleeping", "Fed 120ml milk", or "Changed cloth langot"'
                className={`px-2.5 sm:px-3 py-1.5 rounded-full flex items-center gap-1.5 ${
                  listening ? 'bg-rose-600 text-white animate-pulse' : 'bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100'
                }`}
              >
                {listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                {listening ? 'Listening...' : 'Voice Log'}
              </button>
              <button
                onClick={() => {
                  const nextState = !autoPilot;
                  setAutoPilot(nextState);
                  if (nextState) {
                    const newTarget = Date.now() + 600000;
                    localStorage.setItem(SYNC_TARGET_KEY, String(newTarget));
                    setNextSyncAt(newTarget);
                    setNextSyncSec(600);
                  }
                }}
                className={`px-2.5 sm:px-3 py-1.5 rounded-full border ${
                  autoPilot ? 'bg-sky-50 text-sky-700 border-sky-200' : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                Auto (10m): {autoPilot ? formatTimer(nextSyncSec) : 'OFF'}
              </button>
              <button
                onClick={() => setUnit(unit === 'F' ? 'C' : 'F')}
                className="px-2.5 sm:px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                °{unit}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold">
              <button
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-1 shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" /> Doctor PDF
              </button>
              <button
                onClick={() => setShowCareGuide(true)}
                className="px-3 py-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-1 shadow-sm"
              >
                <FileText className="w-3.5 h-3.5" /> Fever Guide
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-5xl w-full mx-auto p-3 sm:p-4 md:p-6 print:p-0 space-y-4 sm:space-y-5 print:space-y-3">
          {/* LIVE TEMPERATURE ALERT BANNER */}
          {tempAlert && (
            <div
              className={`rounded-2xl p-4 shadow-lg border flex flex-wrap items-center justify-between gap-3 animate-pulse print:hidden ${
                tempAlert.type === 'high'
                  ? 'bg-rose-600 text-white border-rose-700'
                  : 'bg-sky-600 text-white border-sky-700'
              }`}
            >
              <div>
                <p className="font-extrabold text-sm">{tempAlert.title}</p>
                <p className="text-xs opacity-95">{tempAlert.msg}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setShowCareGuide(true)}
                  className="bg-amber-300 hover:bg-amber-400 text-slate-900 px-3 py-1.5 rounded-lg text-xs font-extrabold"
                >
                  Care Guide
                </button>
                <a
                  href={`tel:${data.doctorPhone}`}
                  className="bg-white text-rose-700 px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1"
                >
                  <PhoneCall className="w-3.5 h-3.5" /> Call Doctor
                </a>
                <button
                  onClick={() => setTempAlert(null)}
                  className="bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg text-xs font-bold"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* LIVE DIAPER / LANGOT REMINDER BANNER */}
          {isDiaperDue && (
            <div className="rounded-2xl p-3.5 bg-amber-50 border border-amber-300 shadow-sm flex flex-wrap items-center justify-between gap-3 print:hidden">
              <div className="text-xs">
                <p className="font-extrabold text-amber-950">
                  {isAirTime ? 'Diaper-Free Air Time Completed (15m)' : `Diaper / Langot Check Reminder (${diaperElapsedMins} mins passed)`}
                </p>
                <p className="text-amber-800">
                  {data.childName}'s {data.diaperStatus} — {isAirTime ? 'Ready to put on fresh cloth langot.' : 'Check to prevent skin rash!'}
                </p>
              </div>
              <div className="flex gap-2 text-xs font-bold">
                <button
                  onClick={() => logDiaper('Cloth Langot', 'Fresh')}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  + Fresh Langot
                </button>
                <button
                  onClick={() => logDiaper('Disposable Diaper', 'Fresh')}
                  className="px-3 py-1.5 rounded-xl bg-sky-600 text-white hover:bg-sky-700"
                >
                  + Fresh Diaper
                </button>
              </div>
            </div>
          )}

          {/* Alert Toggles Strip */}
          <section className="bg-white rounded-2xl px-3.5 sm:px-4 py-3 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold print:hidden">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-slate-500">Alerts:</span>
              {[
                ['temp', 'Temp'],
                ['medicine', 'Medicine'],
                ['feeding', 'Feeding'],
                ['diaper', 'Diaper (1h)']
              ].map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setData((p) => ({ ...p, alerts: { ...p.alerts, [key]: !p.alerts[key] } }))}
                  className={`px-2.5 py-1 rounded-full border transition ${
                    data.alerts[key]
                      ? 'bg-sky-50 text-sky-700 border-sky-200'
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}
                >
                  {label} {data.alerts[key] ? 'ON' : 'OFF'}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-emerald-700 font-semibold">
              Synced: {parent.email}
            </span>
          </section>

          {/* ==================== TAB 1: BALANCED 2-COLUMN DASHBOARD ==================== */}
          {activeTab === 'dashboard' && (
            <div className="grid lg:grid-cols-12 gap-4 sm:gap-5 items-start print:block print:space-y-3">
              {/* LEFT COLUMN (7 cols) */}
              <div className="lg:col-span-7 space-y-4 sm:space-y-5 print:space-y-3">
                {/* 1. Thermal Biometrics Card */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 break-inside-avoid">
                  <div className="flex justify-between items-center">
                    <h2 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-sky-600" /> Thermal Biometrics
                    </h2>
                    <span className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      latestTemp.val >= 100.4 ? 'bg-rose-100 text-rose-700' : latestTemp.val <= 96.8 ? 'bg-sky-100 text-sky-700' : 'bg-indigo-50 text-indigo-700'
                    }`}>
                      {latestTemp.val >= 100.4 ? 'FEVER ALERT' : latestTemp.val <= 96.8 ? 'LOW TEMP' : 'NORMAL'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 sm:gap-5">
                    <div className={`w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full border-4 flex flex-col items-center justify-center ${
                      latestTemp.val >= 100.4 ? 'border-rose-500' : latestTemp.val <= 96.8 ? 'border-sky-500' : 'border-indigo-500'
                    }`}>
                      <span className="text-base sm:text-lg font-extrabold text-slate-900">{formatTemp(latestTemp.val)}</span>
                      <span className="text-[10px] font-bold text-slate-400 tracking-wider">LIVE</span>
                    </div>

                    <div className="space-y-2.5 flex-1 min-w-0">
                      <p className="text-[11px] sm:text-xs text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg">
                        Normal Zone (97.5°F - 99.5°F) • {data.alerts.temp ? 'Alarm Active' : 'Silent Mode'}
                      </p>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold print:hidden">
                        <button
                          onClick={() => addTempReading(98.6)}
                          className="px-2.5 sm:px-3 py-1.5 rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
                        >
                          Sync Normal
                        </button>
                        <button
                          onClick={() => addTempReading(101.4)}
                          className="px-2.5 sm:px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100"
                        >
                          Test High
                        </button>
                        <button
                          onClick={() => addTempReading(96.2)}
                          className="px-2.5 sm:px-3 py-1.5 rounded-full bg-sky-50 text-sky-600 border border-sky-200 hover:bg-sky-100"
                        >
                          Test Low
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. 3 SMART STATUS CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-3 break-inside-avoid">
                  <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-200 space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Sleep State (Live)</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-slate-900">{data.sleepState}</span>
                      <button
                        onClick={toggleSleepState}
                        className="text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md hover:bg-indigo-100 print:hidden"
                      >
                        Toggle
                      </button>
                    </div>
                    <p className="text-[11px] text-indigo-600 font-medium">Duration: {sleepElapsedText}</p>
                  </div>

                  <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-200 space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Last Feed (Auto)</p>
                    <p className="font-bold text-sm text-slate-900 truncate" title={data.lastFeed}>{data.lastFeed}</p>
                    <p className={`text-[11px] font-semibold ${feedRemainingMins <= 0 ? 'text-rose-600' : 'text-sky-600'}`}>
                      {feedElapsedMins}m ago • {nextFeedLabel}
                    </p>
                  </div>

                  <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-200 space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Diaper Timer (1h)</p>
                    <p className="font-bold text-xs text-slate-900 truncate" title={data.diaperStatus}>{data.diaperStatus}</p>
                    <p className={`text-[11px] font-semibold ${diaperRemainingMins <= 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {diaperElapsedMins}m ago • {nextDiaperLabel}
                    </p>
                  </div>
                </div>

                {/* 3. Temperature History Bar Graph (Print-Proof Bars) */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 break-inside-avoid">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">Temperature History</h3>
                      <p className="text-[11px] text-slate-400">10-minute auto-sync & virtual band readings</p>
                    </div>
                    <span className="text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full shrink-0">
                      Live Graph
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-1.5 sm:gap-2 h-32 pt-4 px-1 sm:px-2 border-b border-slate-200">
                    {data.temps.map((t) => {
                      const heightPx = Math.min(88, Math.max(22, Math.round((t.val - 94) * 10)));
                      const barHex = t.val >= 100.4 ? '#f43f5e' : t.val <= 96.8 ? '#0ea5e9' : '#4f46e5';
                      return (
                        <div key={t.id} className="flex flex-col items-center justify-end flex-1 gap-1 h-full min-w-0">
                          <span className="text-[9px] sm:text-[10px] font-bold text-slate-600">{t.val}°</span>
                          <div
                            className="w-full max-w-[22px] rounded-t-md transition-all duration-300"
                            style={{
                              height: `${heightPx}px`,
                              backgroundColor: barHex,
                              borderTop: `4px solid ${barHex}`
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-2 text-xs">
                    {data.temps.slice(-4).reverse().map((t) => (
                      <div key={t.id} className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800">{formatTemp(t.val)}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            t.val >= 100.4 ? 'bg-rose-100 text-rose-700' : t.val <= 96.8 ? 'bg-sky-100 text-sky-700' : 'bg-indigo-100 text-indigo-700'
                          }`}>
                            {t.status}
                          </span>
                        </div>
                        <span className="text-slate-400">{t.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. SMART DIAPER & LANGOT CARE HUB */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-3.5 break-inside-avoid">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">Smart Diaper & Langot Hub</h3>
                      <p className="text-[11px] text-slate-400">
                        Today: <strong className="text-indigo-700">{data.clothCount} Cloth</strong> • <strong className="text-sky-700">{data.disposableCount} Diaper</strong>
                      </p>
                    </div>
                    <div className="flex gap-1 text-[11px] font-bold print:hidden">
                      {Object.entries(DIAPER_GUIDES).map(([key, g]) => (
                        <button
                          key={key}
                          onClick={() => setDiaperStage(key)}
                          className={`px-2 py-1 rounded-lg transition ${
                            diaperStage === key ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-[11px] font-bold print:hidden">
                    <button
                      onClick={() => logDiaper('Cloth Langot', 'Wet')}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                    >
                      + Cloth (Wet)
                    </button>
                    <button
                      onClick={() => logDiaper('Cloth Langot', 'Poop')}
                      className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200"
                    >
                      + Cloth (Poop)
                    </button>
                    <button
                      onClick={() => logDiaper('Disposable Diaper', 'Fresh')}
                      className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white shadow-sm"
                    >
                      + Disposable
                    </button>
                    <button
                      onClick={() => logDiaper('Diaper-Free Air Time (15m)')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200"
                    >
                      + Air Time / Rash Cream
                    </button>
                  </div>

                  <div className="bg-sky-50/70 border border-sky-100 rounded-xl p-3.5 space-y-1.5 text-xs">
                    <p className="font-bold text-sky-950">{currentDiaperGuide.title}</p>
                    <p className="text-emerald-800">
                      <strong>Best Preferred:</strong> {currentDiaperGuide.prefer}
                    </p>
                    <p className="text-slate-700">
                      <strong>Kem (Why):</strong> {currentDiaperGuide.why}
                    </p>
                    <p className="text-indigo-800">
                      <strong>Care Tip:</strong> {currentDiaperGuide.tip}
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN (5 cols) */}
              <div className="lg:col-span-5 space-y-4 sm:space-y-5 print:space-y-3">
                {/* Gradient Indigo Daily Report Card */}
                <div
                  style={{ backgroundColor: '#1e1b4b', color: '#ffffff' }}
                  className="bg-gradient-to-br from-indigo-900 to-sky-900 text-white rounded-2xl p-4 sm:p-5 shadow-md space-y-3 break-inside-avoid"
                >
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">{data.childName}'s Daily Report</span>
                    <span className="text-sky-200">{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold">
                    <div className="bg-white/15 rounded-xl p-2.5 text-white">Feeds: <span className="text-amber-300">{data.feedsCount}</span></div>
                    <div className="bg-white/15 rounded-xl p-2.5 text-white">Diapers: <span className="text-sky-300">{data.diapersCount}</span></div>
                    <div className="bg-white/15 rounded-xl p-2.5 text-white">Meds: <span className="text-emerald-300">{data.medicines.length}</span></div>
                    <div className="bg-white/15 rounded-xl p-2.5 text-white">
                      {cleanUnit(data.weight, 'kg')} / {cleanUnit(data.height, 'cm')}
                    </div>
                  </div>
                </div>

                {/* Medicine & Syrup Schedule */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-3.5 break-inside-avoid">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm flex items-center gap-1.5">
                      <Pill className="w-4 h-4 text-indigo-600" /> Medicine & Syrup Schedule
                    </h3>
                    <span className="text-[11px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">
                      {data.medicines.filter((m) => !m.done).length} Active
                    </span>
                  </div>

                  <form onSubmit={addMedicine} className="space-y-2.5 text-xs print:hidden">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Medicine / Syrup Name</label>
                      <input
                        value={medForm.name}
                        onChange={(e) => setMedForm({ ...medForm, name: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                        placeholder="Paracetamol Syrup"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Form / Type</label>
                        <select
                          value={medForm.form}
                          onChange={(e) => setMedForm({ ...medForm, form: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-2 py-2 bg-white"
                        >
                          <option>Syrup (ml)</option>
                          <option>Drops (ml)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Ketla ml? (ml)</label>
                        <input
                          value={medForm.dose}
                          onChange={(e) => setMedForm({ ...medForm, dose: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Kyare Aapvani Che</label>
                        <input
                          value={medForm.time}
                          onChange={(e) => setMedForm({ ...medForm, time: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Repeat Alert</label>
                        <select
                          value={medForm.repeat}
                          onChange={(e) => setMedForm({ ...medForm, repeat: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-2 py-2 bg-white"
                        >
                          <option>Every 4 Hours</option>
                          <option>Every 6 Hours</option>
                          <option>Once Daily</option>
                        </select>
                      </div>
                    </div>
                    <button className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                      + Add Medicine Alert
                    </button>
                  </form>

                  <div className="space-y-1.5 pt-1">
                    {data.medicines.map((m) => (
                      <div
                        key={m.id}
                        onClick={() => setData((p) => ({
                          ...p,
                          medicines: p.medicines.map((x) => (x.id === m.id ? { ...x, done: !x.done } : x))
                        }))}
                        className="flex justify-between items-center p-2 bg-slate-50 rounded-xl text-xs cursor-pointer"
                      >
                        <div>
                          <p className={`font-bold ${m.done ? 'line-through text-slate-400' : ''}`}>{m.name}</p>
                          <p className="text-[11px] text-slate-500">{m.dose} • {m.time} ({m.repeat})</p>
                        </div>
                        {m.done ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Circle className="w-4 h-4 text-slate-300" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Feeding & Age-Smart Guide */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-3 break-inside-avoid">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm">Feeding & Age-Smart Guide</h3>
                    <div className="flex gap-1 text-[11px] font-bold print:hidden">
                      {Object.entries(FEEDING_GUIDES).map(([key, g]) => (
                        <button
                          key={key}
                          onClick={() => setFeedStage(key)}
                          className={`px-2 py-1 rounded-lg transition ${
                            feedStage === key ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-3.5 space-y-2 text-xs">
                    <p className="font-bold text-indigo-950">{currentGuide.title}</p>
                    <p className="text-slate-700 leading-relaxed">
                      <strong>Description:</strong> {currentGuide.desc}
                    </p>
                    <p className="text-emerald-800">
                      <strong>Shu Aapvu:</strong> {currentGuide.give}
                    </p>
                    <p className="text-rose-700">
                      <strong>Shu Na Aapvu:</strong> {currentGuide.avoid}
                    </p>
                  </div>

                  <div className="flex gap-2 text-xs print:hidden">
                    <input
                      placeholder="e.g. Milk 120ml / Khichdi"
                      value={feedInput}
                      onChange={(e) => setFeedInput(e.target.value)}
                      className="border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-0"
                    />
                    <button
                      onClick={() => addFeedLog()}
                      className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 rounded-xl shrink-0"
                    >
                      Add
                    </button>
                  </div>
                  <button
                    onClick={() => addFeedLog('Breastmilk')}
                    className="text-xs font-semibold bg-sky-50 text-sky-800 px-3 py-1 rounded-full print:hidden"
                  >
                    + Breastmilk
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 2: COMPLETE SCHOOL & ACADEMIC HUB ==================== */}
          {activeTab === 'school' && (
            <div className="space-y-4 sm:space-y-5">
              <div className="bg-white rounded-2xl p-2.5 sm:p-3 shadow-sm border border-slate-200 flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold print:hidden">
                {[
                  { id: 'reports', label: `Grade Table & Reports (${data.schoolReports.length})`, icon: BarChart3 },
                  { id: 'exams', label: `Exams (${data.exams.length})`, icon: Calendar },
                  { id: 'homework', label: `Homework (${pendingHomeworkCount})`, icon: BookOpen },
                  { id: 'ptm', label: `PTM & Teachers (${data.teachers.length})`, icon: Users },
                  { id: 'fees', label: `Timetable & Fees (${data.fees.length})`, icon: Wallet }
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setAcademicSubTab(id)}
                    className={`px-3 py-2 rounded-xl flex items-center gap-1.5 transition ${
                      academicSubTab === id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {academicSubTab === 'reports' && (
                <div className="space-y-4 sm:space-y-5">
                  <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 print:hidden">
                    <div>
                      <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-indigo-600" /> Add Standard Report Card
                      </h2>
                      <p className="text-xs text-slate-500">
                        Jem jem standard add karso em niche table ma automatically row add thati jase
                      </p>
                    </div>

                    <form onSubmit={handleAddSchoolReport} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Select Standard / Class</label>
                          <select
                            value={reportForm.standard}
                            onChange={(e) => setReportForm({ ...reportForm, standard: e.target.value })}
                            className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 bg-white font-semibold"
                          >
                            {ALL_STANDARDS.map((std) => (
                              <option key={std} value={std}>{std}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Exam / Term</label>
                          <input
                            placeholder="e.g. Unit Test 1 / Sem 1 / Final"
                            value={reportForm.term}
                            onChange={(e) => setReportForm({ ...reportForm, term: e.target.value })}
                            className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Academic Year</label>
                          <input
                            placeholder="2026-27"
                            value={reportForm.academicYear}
                            onChange={(e) => setReportForm({ ...reportForm, academicYear: e.target.value })}
                            className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Attendance</label>
                          <input
                            placeholder="e.g. 95%"
                            value={reportForm.attendance}
                            onChange={(e) => setReportForm({ ...reportForm, attendance: e.target.value })}
                            className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                          />
                        </div>
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 sm:p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-600 uppercase">Subjects & Marks</span>
                          <button
                            type="button"
                            onClick={addReportSubjectRow}
                            className="text-xs font-bold bg-indigo-100 hover:bg-indigo-200 text-indigo-800 px-2.5 py-1 rounded-lg flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Subject
                          </button>
                        </div>

                        {reportForm.subjects.map((subj) => (
                          <div key={subj.id} className="grid grid-cols-12 gap-1.5 sm:gap-2 items-center">
                            <input
                              placeholder="Subject"
                              value={subj.name}
                              onChange={(e) => updateReportSubject(subj.id, 'name', e.target.value)}
                              className="col-span-5 sm:col-span-6 min-w-0 border border-slate-200 bg-white rounded-xl px-2.5 sm:px-3 py-2"
                            />
                            <input
                              type="number"
                              placeholder="Marks"
                              value={subj.obtained}
                              onChange={(e) => updateReportSubject(subj.id, 'obtained', e.target.value)}
                              className="col-span-3 sm:col-span-2 min-w-0 border border-slate-200 bg-white rounded-xl px-2 py-2 text-center"
                            />
                            <input
                              type="number"
                              placeholder="Max"
                              value={subj.max}
                              onChange={(e) => updateReportSubject(subj.id, 'max', e.target.value)}
                              className="col-span-3 min-w-0 border border-slate-200 bg-white rounded-xl px-2 py-2 text-center"
                            />
                            <button
                              type="button"
                              onClick={() => removeReportSubjectRow(subj.id)}
                              className="col-span-1 text-rose-500 hover:text-rose-700 flex justify-center"
                              title="Remove subject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                        <div className="sm:col-span-8">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">Teacher's Remarks / Note</label>
                          <input
                            placeholder="e.g. Excellent performance in Maths & Science!"
                            value={reportForm.remarks}
                            onChange={(e) => setReportForm({ ...reportForm, remarks: e.target.value })}
                            className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="text-[10px] font-bold text-slate-400 uppercase block">Marksheet Photo (Optional)</label>
                          <label className="mt-1 w-full py-2 px-3 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            {reportForm.photoData ? 'Photo Attached ✓' : 'Attach Marksheet'}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleReportPhotoUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> Add {reportForm.standard} to Grade Table
                      </button>
                    </form>
                  </div>

                  <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 break-inside-avoid">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                          <Table className="w-5 h-5 text-indigo-600" /> {data.childName}'s Added Standards Grade Table
                        </h2>
                        <p className="text-xs text-slate-500">
                          Only added standards appear here ({sortedAddedReports.length} Added)
                        </p>
                      </div>

                      {sortedAddedReports.length > 0 && (
                        <button
                          type="button"
                          onClick={downloadAllStandardsMasterTxt}
                          className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm print:hidden"
                        >
                          <Download className="w-3.5 h-3.5" /> Export Grade Table
                        </button>
                      )}
                    </div>

                    {sortedAddedReports.length === 0 ? (
                      <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-8 text-center space-y-1">
                        <GraduationCap className="w-9 h-9 text-slate-300 mx-auto" />
                        <p className="font-bold text-sm text-slate-700">No standard reports added yet</p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                        <table className="w-full text-xs text-left whitespace-nowrap">
                          <thead>
                            <tr className="bg-indigo-950 text-white uppercase text-[10px] tracking-wider">
                              <th className="py-2.5 px-3.5">Standard / Class</th>
                              <th className="py-2.5 px-3">Term & Year</th>
                              <th className="py-2.5 px-3 text-center">Subjects</th>
                              <th className="py-2.5 px-3 text-center">Marks</th>
                              <th className="py-2.5 px-3 text-center">Percentage</th>
                              <th className="py-2.5 px-3 text-center">Grade</th>
                              <th className="py-2.5 px-3 text-center">Attendance</th>
                              <th className="py-2.5 px-3.5 text-right print:hidden">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {sortedAddedReports.map((rep) => (
                              <tr key={rep.id} className="bg-white hover:bg-indigo-50/40">
                                <td className="py-2.5 px-3.5 font-extrabold text-slate-900">{rep.standard}</td>
                                <td className="py-2.5 px-3">
                                  <span className="font-semibold text-slate-700">
                                    {rep.term} <span className="text-slate-400 font-normal">({rep.academicYear})</span>
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center">{rep.subjects.length} Subjects</td>
                                <td className="py-2.5 px-3 text-center font-bold text-slate-800">
                                  {rep.totalObtained} / {rep.totalMax}
                                </td>
                                <td className="py-2.5 px-3 text-center font-extrabold text-indigo-700">
                                  {rep.percentage}%
                                </td>
                                <td className="py-2.5 px-3 text-center">
                                  <span className={`px-2.5 py-0.5 rounded-full border font-extrabold text-[11px] ${getGradeBadgeStyle(rep.grade)}`}>
                                    {rep.grade}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3 text-center font-medium text-slate-600">{rep.attendance}</td>
                                <td className="py-2.5 px-3.5 text-right print:hidden">
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => setStandardFilter(rep.standard)}
                                      className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-[11px]"
                                    >
                                      View Card
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => deleteSchoolReport(rep.id)}
                                      className="p-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                                      title="Delete Row"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot>
                            <tr className="bg-indigo-50 font-extrabold text-indigo-950 border-t border-indigo-100">
                              <td className="py-2.5 px-3.5" colSpan={3}>
                                Overall Cumulative ({sortedAddedReports.length} Reports Added)
                              </td>
                              <td className="py-2.5 px-3 text-center">{cumulativeObtained} / {cumulativeMax}</td>
                              <td className="py-2.5 px-3 text-center text-indigo-700">{cumulativePct}%</td>
                              <td className="py-2.5 px-3 text-center">
                                <span className={`px-2.5 py-0.5 rounded-full border font-extrabold text-[11px] ${getGradeBadgeStyle(cumulativeGrade)}`}>
                                  {cumulativeGrade}
                                </span>
                              </td>
                              <td colSpan={2} />
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    )}
                  </div>

                  {sortedAddedReports.length > 0 && (
                    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 break-inside-avoid">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                            <BarChart3 className="w-4 h-4 text-indigo-600" /> Academic Performance Comparison Graph
                          </h3>
                          <p className="text-[11px] text-slate-400">Percentage progress across added standards</p>
                        </div>
                        <span className="text-[11px] font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                          {sortedAddedReports.length} Exams Tracked
                        </span>
                      </div>

                      <div className="flex items-end gap-4 h-36 pt-6 px-4 border-b border-slate-200 overflow-x-auto">
                        {sortedAddedReports.map((rep) => {
                          const pctVal = Math.min(100, Math.max(10, Number(rep.percentage) || 0));
                          const heightPx = Math.round((pctVal / 100) * 95);
                          const barHex = pctVal >= 85 ? '#10b981' : pctVal >= 65 ? '#4f46e5' : '#f59e0b';
                          return (
                            <div key={rep.id} className="flex flex-col items-center justify-end min-w-[75px] gap-1 h-full">
                              <span className="text-[11px] font-extrabold text-slate-800">{rep.percentage}%</span>
                              <div
                                className="w-10 rounded-t-lg transition-all duration-300"
                                style={{ height: `${heightPx}px`, backgroundColor: barHex }}
                              />
                              <span className="text-[10px] font-bold text-slate-500 truncate max-w-[85px]" title={`${rep.standard} (${rep.term})`}>
                                {rep.standard}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {sortedAddedReports.length > 0 && (
                    <>
                      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3 print:hidden">
                        <span className="text-xs font-bold text-slate-700">Detailed Subject-Wise Report Cards:</span>
                        <select
                          value={standardFilter}
                          onChange={(e) => setStandardFilter(e.target.value)}
                          className="border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold bg-slate-50"
                        >
                          <option value="ALL">All Added Reports ({sortedAddedReports.length})</option>
                          {ALL_STANDARDS.map((std) => (
                            <option key={std} value={std}>{std}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-4">
                        {filteredReports.map((rep) => (
                          <div
                            key={rep.id}
                            className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 break-inside-avoid"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                              <div className="flex items-center gap-3">
                                <span className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-extrabold text-xs">
                                  {rep.standard}
                                </span>
                                <div>
                                  <h3 className="font-extrabold text-sm text-slate-900">
                                    {rep.term} • <span className="text-slate-500 font-semibold">{rep.academicYear}</span>
                                  </h3>
                                  <p className="text-[11px] text-slate-500">Attendance: {rep.attendance}</p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full border font-extrabold text-xs ${getGradeBadgeStyle(rep.grade)}`}>
                                  {rep.percentage}% • Grade {rep.grade}
                                </span>
                                <button
                                  onClick={() => downloadSchoolReportTxt(rep)}
                                  className="p-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 print:hidden"
                                  title="Download Report (.TXT)"
                                >
                                  <Download className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => deleteSchoolReport(rep.id)}
                                  className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 print:hidden"
                                  title="Delete Report"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            <div className="overflow-x-auto">
                              <table className="w-full text-xs text-left whitespace-nowrap">
                                <thead>
                                  <tr className="bg-slate-50 text-slate-500 uppercase text-[10px]">
                                    <th className="py-2 px-3 rounded-l-lg">Subject</th>
                                    <th className="py-2 px-3 text-center">Marks Obtained</th>
                                    <th className="py-2 px-3 text-center">Max Marks</th>
                                    <th className="py-2 px-3 text-right rounded-r-lg">Percentage</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {rep.subjects.map((s) => {
                                    const subPct = Math.round((s.obtained / s.max) * 100);
                                    return (
                                      <tr key={s.id}>
                                        <td className="py-2 px-3 font-semibold text-slate-800">{s.name}</td>
                                        <td className="py-2 px-3 text-center font-bold text-indigo-700">{s.obtained}</td>
                                        <td className="py-2 px-3 text-center text-slate-500">{s.max}</td>
                                        <td className="py-2 px-3 text-right font-semibold text-slate-700">{subPct}%</td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                                <tfoot>
                                  <tr className="bg-indigo-50/70 font-extrabold text-indigo-950">
                                    <td className="py-2 px-3 rounded-l-lg">Grand Total</td>
                                    <td className="py-2 px-3 text-center">{rep.totalObtained}</td>
                                    <td className="py-2 px-3 text-center">{rep.totalMax}</td>
                                    <td className="py-2 px-3 text-right rounded-r-lg">{rep.percentage}% ({rep.grade})</td>
                                  </tr>
                                </tfoot>
                              </table>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl text-xs">
                              <p className="text-slate-700">
                                <strong>Teacher's Remarks:</strong> {rep.remarks}
                              </p>
                              {rep.photoData && (
                                <button
                                  onClick={() =>
                                    setSelectedMemory({
                                      imageData: rep.photoData,
                                      caption: `${rep.standard} — ${rep.term}`,
                                      ageTag: rep.academicYear,
                                      date: `Grade ${rep.grade} (${rep.percentage}%)`
                                    })
                                  }
                                  className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-bold text-[11px] print:hidden"
                                >
                                  View Marksheet Photo
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {academicSubTab === 'exams' && (
                <div className="space-y-4 sm:space-y-5">
                  <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 print:hidden">
                    <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-indigo-600" /> Exam Timetable & Live Countdown
                    </h2>

                    <form onSubmit={handleAddExam} className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs items-end">
                      <div className="sm:col-span-3">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Exam Name</label>
                        <input
                          placeholder="e.g. Unit Test 2 / Final"
                          value={examForm.examName}
                          onChange={(e) => setExamForm({ ...examForm, examName: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Subject</label>
                        <input
                          placeholder="e.g. Science / Maths"
                          value={examForm.subject}
                          onChange={(e) => setExamForm({ ...examForm, subject: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Exam Date</label>
                        <input
                          type="date"
                          value={examForm.date}
                          onChange={(e) => setExamForm({ ...examForm, date: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-2.5 py-2"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Syllabus / Chapters</label>
                        <input
                          placeholder="e.g. Ch 1 to 5"
                          value={examForm.syllabus}
                          onChange={(e) => setExamForm({ ...examForm, syllabus: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <button className="sm:col-span-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-1">
                        <Plus className="w-4 h-4" /> <span className="sm:hidden">Add Exam</span>
                      </button>
                    </form>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {data.exams.map((ex) => {
                      const days = getDaysUntil(ex.date);
                      let badgeText = ex.date;
                      let badgeClass = 'bg-slate-100 text-slate-600';
                      if (days !== null) {
                        if (days < 0) {
                          badgeText = 'Completed';
                          badgeClass = 'bg-slate-100 text-slate-500';
                        } else if (days === 0) {
                          badgeText = 'Exam Today!';
                          badgeClass = 'bg-rose-600 text-white animate-pulse';
                        } else if (days === 1) {
                          badgeText = 'Tomorrow!';
                          badgeClass = 'bg-amber-500 text-white';
                        } else {
                          badgeText = `In ${days} Days`;
                          badgeClass = 'bg-sky-50 text-sky-700 border border-sky-200';
                        }
                      }

                      return (
                        <div key={ex.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex justify-between items-start gap-3 break-inside-avoid">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${badgeClass}`}>
                                {badgeText}
                              </span>
                              <span className="text-xs font-semibold text-slate-400">{ex.examName}</span>
                            </div>
                            <h3 className="font-extrabold text-base text-slate-900">{ex.subject}</h3>
                            <p className="text-xs text-slate-600">Date: <strong>{ex.date}</strong></p>
                            <p className="text-xs text-indigo-700 bg-indigo-50/70 px-2.5 py-1 rounded-lg inline-block">
                              Syllabus: {ex.syllabus}
                            </p>
                          </div>
                          <button
                            onClick={() => deleteExam(ex.id)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 print:hidden"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {academicSubTab === 'homework' && (
                <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-600" /> Daily Homework & Project Tracker
                    </h2>
                    <span className="text-xs font-bold bg-amber-50 text-amber-800 px-3 py-1 rounded-full">
                      {pendingHomeworkCount} Pending
                    </span>
                  </div>

                  <form onSubmit={handleAddHomework} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 text-xs print:hidden">
                    <input
                      placeholder="Subject (e.g. Maths)"
                      value={hwForm.subject}
                      onChange={(e) => setHwForm({ ...hwForm, subject: e.target.value })}
                      className="sm:col-span-3 border border-slate-200 rounded-xl px-3 py-2"
                    />
                    <input
                      placeholder="Homework / Project Details..."
                      value={hwForm.task}
                      onChange={(e) => setHwForm({ ...hwForm, task: e.target.value })}
                      className="sm:col-span-6 border border-slate-200 rounded-xl px-3 py-2"
                    />
                    <input
                      type="date"
                      value={hwForm.dueDate}
                      onChange={(e) => setHwForm({ ...hwForm, dueDate: e.target.value })}
                      className="sm:col-span-2 border border-slate-200 rounded-xl px-2.5 py-2"
                    />
                    <button className="sm:col-span-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-1">
                      <Plus className="w-4 h-4" /> <span className="sm:hidden">Add Homework</span>
                    </button>
                  </form>

                  <div className="space-y-2">
                    {data.homeworks.map((hw) => (
                      <div
                        key={hw.id}
                        className="flex items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl text-xs break-inside-avoid"
                      >
                        <div
                          onClick={() => toggleHomework(hw.id)}
                          className="flex items-center gap-3 cursor-pointer flex-1"
                        >
                          {hw.done ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                          )}
                          <div>
                            <p className={`font-bold text-sm ${hw.done ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                              <span className="text-indigo-600">[{hw.subject}]</span> {hw.task}
                            </p>
                            <p className="text-[11px] text-slate-500">Submission Due: {hw.dueDate}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => deleteHomework(hw.id)}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 print:hidden"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {academicSubTab === 'ptm' && (
                <div className="grid lg:grid-cols-12 gap-4 sm:gap-5">
                  <div className="lg:col-span-5 bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <Users className="w-4 h-4 text-indigo-600" /> Teacher & Tuition Directory
                    </h3>

                    <form onSubmit={handleAddTeacher} className="space-y-2 text-xs print:hidden">
                      <input
                        placeholder="Teacher Name"
                        value={teacherForm.name}
                        onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-3 py-2"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          placeholder="Subject / Role"
                          value={teacherForm.role}
                          onChange={(e) => setTeacherForm({ ...teacherForm, role: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2"
                        />
                        <input
                          placeholder="Phone Number"
                          value={teacherForm.phone}
                          onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <button className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
                        + Add Teacher Contact
                      </button>
                    </form>

                    <div className="space-y-2">
                      {data.teachers.map((t) => (
                        <div key={t.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-xs break-inside-avoid">
                          <div>
                            <p className="font-bold text-slate-900">{t.name}</p>
                            <p className="text-[11px] text-slate-500">{t.role} • {t.phone}</p>
                          </div>
                          <div className="flex items-center gap-1.5 print:hidden">
                            <a
                              href={`tel:${t.phone}`}
                              className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                              title="Call Teacher"
                            >
                              <PhoneCall className="w-3.5 h-3.5" />
                            </a>
                            <button
                              onClick={() => deleteTeacher(t.id)}
                              className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4">
                    <h3 className="font-bold text-sm text-slate-900">Parent-Teacher Meeting (PTM) Feedback Log</h3>

                    <form onSubmit={handleAddPtmNote} className="space-y-2.5 text-xs print:hidden">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="date"
                          value={ptmForm.date}
                          onChange={(e) => setPtmForm({ ...ptmForm, date: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2"
                        />
                        <input
                          placeholder="Teacher Name"
                          value={ptmForm.teacherName}
                          onChange={(e) => setPtmForm({ ...ptmForm, teacherName: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <input
                        placeholder="PTM Feedback / Improvement Points..."
                        value={ptmForm.feedback}
                        onChange={(e) => setPtmForm({ ...ptmForm, feedback: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-3 py-2"
                      />
                      <button className="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold">
                        + Save PTM Note
                      </button>
                    </form>

                    <div className="space-y-2.5">
                      {data.ptmNotes.map((p) => (
                        <div key={p.id} className="p-3.5 bg-indigo-50/60 border border-indigo-100 rounded-xl text-xs flex justify-between gap-3 break-inside-avoid">
                          <div className="space-y-1">
                            <p className="font-bold text-indigo-950">{p.teacherName} <span className="text-slate-400 font-normal">({p.date})</span></p>
                            <p className="text-slate-700">{p.feedback}</p>
                          </div>
                          <button
                            onClick={() => deletePtmNote(p.id)}
                            className="p-1.5 rounded-lg bg-white text-rose-600 h-fit print:hidden"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {academicSubTab === 'fees' && (
                <div className="grid lg:grid-cols-12 gap-4 sm:gap-5">
                  <div className="lg:col-span-6 bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4">
                    <h3 className="font-bold text-sm text-slate-900">Weekly Class & Tuition Timetable</h3>

                    <form onSubmit={handleAddTimetable} className="space-y-2 text-xs print:hidden">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <select
                          value={ttForm.day}
                          onChange={(e) => setTtForm({ ...ttForm, day: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2 bg-white font-semibold"
                        >
                          {WEEK_DAYS.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                        <input
                          placeholder="Time (e.g. 09:00 AM - 12:00 PM)"
                          value={ttForm.time}
                          onChange={(e) => setTtForm({ ...ttForm, time: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <div className="flex gap-2">
                        <input
                          placeholder="Subjects / Class / Tuition Activity"
                          value={ttForm.activity}
                          onChange={(e) => setTtForm({ ...ttForm, activity: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-0"
                        />
                        <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold shrink-0">
                          Add
                        </button>
                      </div>
                    </form>

                    <div className="space-y-2">
                      {data.timetable.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-xs break-inside-avoid">
                          <div>
                            <span className="font-extrabold text-indigo-700">{item.day}</span> • <span className="text-slate-500">{item.time}</span>
                            <p className="font-semibold text-slate-800 mt-0.5">{item.activity}</p>
                          </div>
                          <button
                            onClick={() => deleteTimetable(item.id)}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-600 print:hidden"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-6 bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4">
                    <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-sky-600" /> School & Tuition Fee Tracker
                    </h3>

                    <form onSubmit={handleAddFee} className="space-y-2.5 text-xs print:hidden">
                      <input
                        placeholder="Fee Title (e.g. Term 2 School Fee / Bus Fee)"
                        value={feeForm.title}
                        onChange={(e) => setFeeForm({ ...feeForm, title: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-3 py-2"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          placeholder="Amount (₹)"
                          value={feeForm.amount}
                          onChange={(e) => setFeeForm({ ...feeForm, amount: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2"
                        />
                        <input
                          type="date"
                          value={feeForm.dueDate}
                          onChange={(e) => setFeeForm({ ...feeForm, dueDate: e.target.value })}
                          className="border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={feeForm.paid}
                            onChange={(e) => setFeeForm({ ...feeForm, paid: e.target.checked })}
                          />
                          Already Paid
                        </label>
                        <label className="px-3 py-1.5 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 text-indigo-700 font-bold cursor-pointer">
                          {feeForm.receiptData ? 'Receipt Attached ✓' : '+ Receipt Photo'}
                          <input type="file" accept="image/*" onChange={handleFeeReceiptUpload} className="hidden" />
                        </label>
                      </div>
                      <button className="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold">
                        + Save Fee Record
                      </button>
                    </form>

                    <div className="space-y-2.5">
                      {data.fees.map((f) => (
                        <div key={f.id} className="p-3 bg-slate-50 rounded-xl text-xs flex items-center justify-between gap-2 break-inside-avoid">
                          <div>
                            <p className="font-bold text-slate-900">{f.title}</p>
                            <p className="text-[11px] text-slate-500">₹{f.amount} • Due: {f.dueDate}</p>
                            {f.receiptData && (
                              <button
                                onClick={() =>
                                  setSelectedMemory({
                                    imageData: f.receiptData,
                                    caption: f.title,
                                    ageTag: `₹${f.amount}`,
                                    date: `Due: ${f.dueDate}`
                                  })
                                }
                                className="text-[11px] font-bold text-indigo-600 mt-0.5 print:hidden"
                              >
                                View Receipt
                              </button>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => toggleFeePaid(f.id)}
                              className={`px-2.5 py-1 rounded-full font-extrabold text-[10px] ${
                                f.paid
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {f.paid ? 'PAID ✓' : 'PENDING'}
                            </button>
                            <button
                              onClick={() => deleteFee(f.id)}
                              className="p-1.5 rounded-lg bg-rose-50 text-rose-600 print:hidden"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB 3: BABY & CHILD ACHIEVEMENTS ==================== */}
          {activeTab === 'achievements' && (
            <div className="space-y-4 sm:space-y-5">
              <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 print:hidden">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-500" /> {data.childName}'s Achievements & Awards
                    </h2>
                    <p className="text-xs text-slate-500">Celebrate baby firsts, school awards, sports medals & special badges</p>
                  </div>
                  <span className="text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full">
                    {data.achievements.length} Trophies Unlocked
                  </span>
                </div>

                <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-3.5 space-y-2">
                  <p className="text-[10px] font-bold text-indigo-800 uppercase">Quick Unlock Popular Badges (Tap to Award)</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_BADGES.map((b) => (
                      <button
                        key={b.title}
                        type="button"
                        onClick={() => handleQuickBadge(b)}
                        className="text-xs font-semibold bg-white hover:bg-indigo-600 hover:text-white text-indigo-900 border border-indigo-200 px-3 py-1.5 rounded-full transition flex items-center gap-1.5 shadow-sm"
                      >
                        <Award className="w-3.5 h-3.5 text-amber-500" /> + {b.title}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleAddAchievement} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="lg:col-span-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Achievement / Award Title</label>
                      <input
                        placeholder="e.g. First Steps, 1st Prize in Fancy Dress, Swimming Medal..."
                        value={achievementForm.title}
                        onChange={(e) => setAchievementForm({ ...achievementForm, title: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Category</label>
                      <select
                        value={achievementForm.category}
                        onChange={(e) => setAchievementForm({ ...achievementForm, category: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2 bg-white font-semibold"
                      >
                        {ACHIEVEMENT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Age / Class</label>
                      <input
                        placeholder="e.g. 10 Months / Std 2"
                        value={achievementForm.ageOrClass}
                        onChange={(e) => setAchievementForm({ ...achievementForm, ageOrClass: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    <div className="sm:col-span-3">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Date Achieved</label>
                      <input
                        type="date"
                        value={achievementForm.date}
                        onChange={(e) => setAchievementForm({ ...achievementForm, date: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Description / Proud Moment Note</label>
                      <input
                        placeholder="e.g. Clapped and smiled after taking 5 steps!"
                        value={achievementForm.note}
                        onChange={(e) => setAchievementForm({ ...achievementForm, note: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="text-[10px] font-bold text-slate-400 uppercase block">Certificate / Trophy Photo (Optional)</label>
                      <label className="mt-1 w-full py-2 px-3 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 font-bold flex items-center justify-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        {achievementForm.photoData ? 'Photo Attached ✓' : 'Attach Photo'}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAchievementPhotoUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Trophy className="w-4 h-4" /> Save Achievement
                  </button>
                </form>
              </div>

              <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-200 flex flex-wrap items-center gap-2 text-xs font-semibold print:hidden">
                <button
                  onClick={() => setAchievementFilter('ALL')}
                  className={`px-3 py-1.5 rounded-full transition ${
                    achievementFilter === 'ALL' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All ({data.achievements.length})
                </button>
                {ACHIEVEMENT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setAchievementFilter(cat)}
                    className={`px-3 py-1.5 rounded-full transition ${
                      achievementFilter === cat ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredAchievements.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-2">
                  <Trophy className="w-10 h-10 text-amber-300 mx-auto" />
                  <p className="font-bold text-sm text-slate-700">No achievements in this category yet</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredAchievements.map((ach) => (
                    <div
                      key={ach.id}
                      className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col justify-between space-y-3 hover:shadow-md transition break-inside-avoid"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-500 text-white flex items-center justify-center shadow-sm shrink-0">
                            <Trophy className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">
                            {ach.category}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-extrabold text-sm text-slate-900">{ach.title}</h3>
                          <p className="text-[11px] font-semibold text-sky-600 mt-0.5">
                            {ach.ageOrClass} • {ach.date}
                          </p>
                        </div>

                        <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl">
                          {ach.note}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        {ach.photoData ? (
                          <button
                            onClick={() =>
                              setSelectedMemory({
                                imageData: ach.photoData,
                                caption: ach.title,
                                ageTag: `${ach.category} • ${ach.ageOrClass}`,
                                date: ach.date
                              })
                            }
                            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 print:hidden"
                          >
                            <Award className="w-3.5 h-3.5" /> View Certificate
                          </button>
                        ) : (
                          <span className="text-[11px] text-amber-600 font-semibold flex items-center gap-1">
                            <Award className="w-3.5 h-3.5" /> Verified Milestone
                          </span>
                        )}

                        <button
                          onClick={() => deleteAchievement(ach.id)}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 print:hidden"
                          title="Delete Achievement"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB 4: BABY MEMORIES GALLERY (UPLOAD + LIVE CAMERA) ==================== */}
          {activeTab === 'memories' && (
            <div className="space-y-4 sm:space-y-5">
              <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 print:hidden">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-indigo-600" /> {data.childName}'s Photo Memories
                    </h2>
                    <p className="text-xs text-slate-500">Click a live photo with camera or upload from gallery</p>
                  </div>
                  <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full shrink-0">
                    {data.memories.length} Saved
                  </span>
                </div>

                <form onSubmit={handleSaveMemory} className="grid md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-5 border-2 border-dashed border-indigo-200 bg-indigo-50/40 rounded-2xl p-4 flex flex-col items-center justify-center text-center min-h-[175px] space-y-3">
                    {memoryForm.imageData ? (
                      <div className="relative">
                        <img
                          src={memoryForm.imageData}
                          alt="Preview"
                          className="max-h-36 rounded-xl object-cover shadow-sm"
                        />
                        <button
                          type="button"
                          onClick={() => setMemoryForm((p) => ({ ...p, imageData: '' }))}
                          className="absolute -top-2 -right-2 bg-rose-600 text-white rounded-full p-1 shadow"
                          title="Remove preview"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <Camera className="w-8 h-8 text-indigo-500 mx-auto" />
                        <p className="text-xs font-bold text-indigo-950">
                          {compressingPhoto ? 'Processing Photo...' : 'Capture or Upload Photo'}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={openCamera}
                        className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                      >
                        <Aperture className="w-3.5 h-3.5" /> Click Photo
                      </button>

                      <label className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-indigo-700 border border-indigo-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm">
                        <Upload className="w-3.5 h-3.5" /> Gallery
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoSelect}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {cameraError && (
                      <p className="text-[11px] text-rose-600 font-medium">{cameraError}</p>
                    )}
                  </div>

                  <div className="md:col-span-7 space-y-3 text-xs">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Memory Title / Caption</label>
                      <input
                        placeholder="e.g. First Cute Smile, First Day of School..."
                        value={memoryForm.caption}
                        onChange={(e) => setMemoryForm({ ...memoryForm, caption: e.target.value })}
                        className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2.5"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Age / Class Tag</label>
                        <input
                          placeholder="e.g. 12 Days old / Std 1"
                          value={memoryForm.ageTag}
                          onChange={(e) => setMemoryForm({ ...memoryForm, ageTag: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Memory Date</label>
                        <input
                          type="date"
                          value={memoryForm.date}
                          onChange={(e) => setMemoryForm({ ...memoryForm, date: e.target.value })}
                          className="w-full mt-1 border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={compressingPhoto}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" /> Save to Memories
                    </button>
                  </div>
                </form>
              </div>

              {data.memories.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-2">
                  <Camera className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="font-bold text-sm text-slate-700">No memories added yet</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.memories.map((mem) => (
                    <div
                      key={mem.id}
                      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 flex flex-col justify-between group break-inside-avoid"
                    >
                      <div
                        onClick={() => setSelectedMemory(mem)}
                        className="relative h-52 bg-slate-100 cursor-pointer overflow-hidden"
                      >
                        <img
                          src={mem.imageData}
                          alt={mem.caption}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-indigo-950/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                          {mem.ageTag}
                        </span>
                      </div>

                      <div className="p-3.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-slate-900 truncate">{mem.caption}</p>
                          <p className="text-[11px] text-slate-400">{mem.date}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 print:hidden">
                          <a
                            href={mem.imageData}
                            download={`${data.childName}_${mem.id}.jpg`}
                            className="p-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700"
                            title="Download Photo"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => deleteMemory(mem.id)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                            title="Delete Memory"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB 5: CRY TRANSLATOR ==================== */}
          {activeTab === 'cry' && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 max-w-xl mx-auto text-center space-y-4">
              <Volume2 className="w-10 h-10 text-indigo-600 mx-auto" />
              <h2 className="text-lg font-bold">AI Cry Translator</h2>
              <p className="text-xs text-slate-500">Analyze baby's cry pattern to identify hunger, sleep, or discomfort.</p>
              <button
                onClick={() => {
                  setCryScanning(true);
                  setTimeout(() => {
                    setCryMatch(CRY_RESULTS[Math.floor(Math.random() * CRY_RESULTS.length)]);
                    setCryScanning(false);
                  }, 1500);
                }}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
              >
                {cryScanning ? 'Listening & Analyzing...' : 'Start Cry Analysis'}
              </button>
              {cryMatch && (
                <div className="p-4 bg-sky-50 border border-sky-200 rounded-xl text-left text-sm space-y-1">
                  <p className="font-bold text-sky-950">{cryMatch.type} ({cryMatch.conf})</p>
                  <p className="text-slate-700 text-xs">{cryMatch.tip}</p>
                </div>
              )}
            </div>
          )}

          {/* ==================== TAB 6: GROWTH & MILESTONES ==================== */}
          {activeTab === 'milestones' && (
            <div className="grid md:grid-cols-12 gap-4 sm:gap-5">
              <div className="md:col-span-5 bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 break-inside-avoid">
                <h2 className="font-bold text-base flex items-center gap-2 text-slate-900">
                  <Scale className="w-5 h-5 text-sky-600" /> Weight & Height Tracker
                </h2>

                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-sky-50 rounded-xl p-3">
                    <p className="text-[11px] font-bold text-sky-700 uppercase">Current Weight</p>
                    <p className="text-xl font-extrabold text-sky-950 mt-0.5">{cleanUnit(data.weight, ' kg')}</p>
                  </div>
                  <div className="bg-indigo-50 rounded-xl p-3">
                    <p className="text-[11px] font-bold text-indigo-700 uppercase">Current Height</p>
                    <p className="text-xl font-extrabold text-indigo-950 mt-0.5">{cleanUnit(data.height, ' cm')}</p>
                  </div>
                </div>

                <form onSubmit={addGrowthEntry} className="space-y-2.5 text-xs print:hidden">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      step="0.1"
                      placeholder="Weight (kg)"
                      value={growthForm.weight}
                      onChange={(e) => setGrowthForm({ ...growthForm, weight: e.target.value })}
                      className="border border-slate-200 rounded-xl px-3 py-2"
                    />
                    <input
                      type="number"
                      step="0.5"
                      placeholder="Height (cm)"
                      value={growthForm.height}
                      onChange={(e) => setGrowthForm({ ...growthForm, height: e.target.value })}
                      className="border border-slate-200 rounded-xl px-3 py-2"
                    />
                  </div>
                  <button className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-1">
                    <Plus className="w-4 h-4" /> Log Growth Reading
                  </button>
                </form>

                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 uppercase">Growth History</p>
                  {data.growthHistory.map((g) => (
                    <div key={g.id} className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-xl text-xs">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <Ruler className="w-3.5 h-3.5 text-sky-600" /> {cleanUnit(g.weight, ' kg')} • {cleanUnit(g.height, ' cm')}
                      </span>
                      <span className="text-slate-400">{g.date}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-7 bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 space-y-4 break-inside-avoid">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h2 className="font-bold text-base flex items-center gap-2">
                    <Star className="w-5 h-5 text-indigo-600" /> Developmental Milestones
                  </h2>
                  <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                    {milestonePct}% Completed ({milestonesDone}/{data.milestones.length})
                  </span>
                </div>

                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${milestonePct}%` }}
                  />
                </div>

                <form onSubmit={addCustomMilestone} className="flex gap-2 text-xs print:hidden">
                  <input
                    placeholder="Add custom milestone (e.g. First Tooth)"
                    value={milestoneForm.title}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, title: e.target.value })}
                    className="border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-0"
                  />
                  <input
                    type="number"
                    placeholder="Months"
                    value={milestoneForm.month}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, month: e.target.value })}
                    className="border border-slate-200 rounded-xl px-2.5 py-2 w-20 sm:w-24"
                  />
                  <button className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-3.5 sm:px-4 rounded-xl shrink-0">
                    Add
                  </button>
                </form>

                <div className="space-y-2">
                  {data.milestones.map((m) => (
                    <div
                      key={m.id}
                      onClick={() => toggleMilestone(m.id)}
                      className="flex justify-between items-center p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer text-sm transition"
                    >
                      <div>
                        <p className={`font-semibold ${m.done ? 'text-slate-900' : 'text-slate-700'}`}>
                          {m.title} <span className="text-xs font-normal text-slate-400">({m.month} Months)</span>
                        </p>
                        {m.achievedDate && (
                          <p className="text-[11px] text-emerald-600 font-medium">Achieved on {m.achievedDate}</p>
                        )}
                      </div>
                      {m.done ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-slate-300" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 7: DAILY LOGS ==================== */}
          {activeTab === 'logs' && (
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 space-y-3">
              <h2 className="font-bold text-base flex items-center gap-2"><Clock className="w-5 h-5 text-sky-600" /> Daily Activity Logs</h2>
              {data.logs.map((l) => (
                <div key={l.id} className="flex justify-between items-center gap-2 p-3 bg-slate-50 rounded-xl text-xs break-inside-avoid">
                  <span className="font-medium">{l.text}</span>
                  <span className="text-slate-400 shrink-0">{l.time}</span>
                </div>
              ))}
            </div>
          )}

          {/* ==================== TAB 8: VACCINATIONS ==================== */}
          {activeTab === 'vaccines' && (
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h2 className="font-bold text-base flex items-center gap-2">
                  <Syringe className="w-5 h-5 text-indigo-600" /> Vaccination Tracker
                </h2>
                <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                  {vaccinePct}% Completed ({vaccinesDone}/{data.vaccines.length})
                </span>
              </div>

              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${vaccinePct}%` }}
                />
              </div>

              <form onSubmit={addCustomVaccine} className="flex flex-wrap gap-2 text-xs print:hidden">
                <input
                  placeholder="Vaccine Name (e.g. MMR / Polio)"
                  value={vaccineForm.name}
                  onChange={(e) => setVaccineForm({ ...vaccineForm, name: e.target.value })}
                  className="border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-[160px]"
                />
                <input
                  placeholder="Due Age (e.g. 9 Months)"
                  value={vaccineForm.due}
                  onChange={(e) => setVaccineForm({ ...vaccineForm, due: e.target.value })}
                  className="border border-slate-200 rounded-xl px-3 py-2 w-40 sm:w-48"
                />
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-1">
                  <Plus className="w-4 h-4" /> Add
                </button>
              </form>

              <div className="space-y-2">
                {data.vaccines.map((v) => (
                  <div
                    key={v.id}
                    onClick={() => setData((p) => ({
                      ...p,
                      vaccines: p.vaccines.map((x) => (x.id === v.id ? { ...x, done: !x.done } : x))
                    }))}
                    className="flex justify-between items-center p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer text-sm transition break-inside-avoid"
                  >
                    <span className={v.done ? 'line-through text-slate-400' : 'font-medium'}>{v.name}</span>
                    {v.done ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-slate-300" />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ==================== MOBILE STICKY BOTTOM NAV BAR (< md) ==================== */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-indigo-950 border-t border-indigo-800 px-1 py-1.5 flex items-center justify-between overflow-x-auto print:hidden">
        {NAV_ITEMS.map(({ id, short, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleSelectTab(id)}
            className={`flex flex-col items-center justify-center min-w-[54px] flex-1 py-1 rounded-lg text-[10px] font-bold transition ${
              activeTab === id ? 'text-sky-300 bg-indigo-900/90' : 'text-indigo-300/70 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4 mb-0.5" />
            <span className="truncate">{short}</span>
          </button>
        ))}
      </nav>

      {/* ==================== MODAL 1: EDIT BABY PROFILE ==================== */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-base">Edit Child & Doctor Profile</h3>
              <button onClick={() => setShowProfileModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={saveProfileEdit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-500 uppercase text-[10px]">Child Name</label>
                <input
                  value={profileDraft.childName}
                  onChange={(e) => setProfileDraft({ ...profileDraft, childName: e.target.value })}
                  className="w-full mt-1 border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="font-bold text-slate-500 uppercase text-[10px]">Age / Class Label</label>
                <input
                  value={profileDraft.ageLabel}
                  onChange={(e) => setProfileDraft({ ...profileDraft, ageLabel: e.target.value })}
                  className="w-full mt-1 border rounded-xl px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-500 uppercase text-[10px]">Weight (kg)</label>
                  <input
                    value={profileDraft.weight}
                    onChange={(e) => setProfileDraft({ ...profileDraft, weight: e.target.value })}
                    className="w-full mt-1 border rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-500 uppercase text-[10px]">Height (cm)</label>
                  <input
                    value={profileDraft.height}
                    onChange={(e) => setProfileDraft({ ...profileDraft, height: e.target.value })}
                    className="w-full mt-1 border rounded-xl px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-500 uppercase text-[10px]">Pediatrician Name</label>
                <input
                  value={profileDraft.doctorName}
                  onChange={(e) => setProfileDraft({ ...profileDraft, doctorName: e.target.value })}
                  className="w-full mt-1 border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="font-bold text-slate-500 uppercase text-[10px]">Pediatrician Phone (SOS)</label>
                <input
                  value={profileDraft.doctorPhone}
                  onChange={(e) => setProfileDraft({ ...profileDraft, doctorPhone: e.target.value })}
                  className="w-full mt-1 border rounded-xl px-3 py-2"
                />
              </div>
              <button className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL 2: EMERGENCY DOCTOR SOS ==================== */}
      {showSosModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
              <PhoneCall className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-slate-900">Emergency Pediatrician SOS</h3>
              <p className="text-xs text-slate-500 mt-1">{data.doctorName}</p>
              <p className="text-base font-bold text-slate-800 mt-1">{data.doctorPhone}</p>
            </div>
            <div className="flex gap-2">
              <a
                href={`tel:${data.doctorPhone}`}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm"
              >
                Call Now
              </a>
              <button
                onClick={() => { setShowSosModal(false); openProfileEdit(); }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Edit No.
              </button>
            </div>
            <button
              onClick={() => setShowSosModal(false)}
              className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ==================== MODAL 3: FEVER CARE GUIDE REPORT ==================== */}
      {showCareGuide && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-2xl w-full max-w-xl p-5 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="font-extrabold text-base text-rose-700">
                  Pediatric High Fever Care Guide ({data.childName})
                </h3>
                <p className="text-xs text-slate-500">
                  Current Reading: <strong>{formatTemp(latestTemp.val)}</strong> • {new Date().toLocaleString('en-IN')}
                </p>
              </div>
              <button onClick={() => setShowCareGuide(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <pre className="bg-slate-900 text-emerald-300 p-4 rounded-xl text-[11px] leading-relaxed overflow-x-auto font-mono whitespace-pre-wrap">
              {getFeverGuideText()}
            </pre>

            <div className="flex flex-wrap justify-end gap-2">
              <button
                onClick={downloadFeverGuide}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
              >
                Download .TXT Report
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs"
              >
                Print / Save PDF
              </button>
              <button
                onClick={() => setShowCareGuide(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL 4: FULL-SCREEN PHOTO LIGHTBOX ==================== */}
      {selectedMemory && (
        <div
          onClick={() => setSelectedMemory(null)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 print:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <img
              src={selectedMemory.imageData}
              alt={selectedMemory.caption}
              className="w-full max-h-[65vh] object-contain bg-slate-950"
            />
            <div className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-extrabold text-sm text-slate-900">{selectedMemory.caption}</p>
                <p className="text-xs text-slate-500">{selectedMemory.ageTag} • {selectedMemory.date}</p>
              </div>
              <button
                onClick={() => setSelectedMemory(null)}
                className="px-4 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL 5: LIVE CAMERA CAPTURE ==================== */}
      {cameraOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-indigo-600" /> Click {data.childName}'s Photo
              </h3>
              <button onClick={stopCamera} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-950 flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full max-h-[60vh] object-cover"
              />
            </div>

            <div className="p-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={captureLivePhoto}
                className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
              >
                <Aperture className="w-4 h-4" /> Capture Photo
              </button>
              <button
                type="button"
                onClick={stopCamera}
                className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
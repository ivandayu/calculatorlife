import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home,
  Utensils,
  Scale,
  Heart,
  User,
  Calendar,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Plus,
  Minus,
  MoreHorizontal,
  Camera,
  Image as ImageIcon,
  Flame,
  Droplets,
  Footprints,
  Activity,
  BarChart3,
  ArrowLeft,
  Bookmark,
  Trash2,
  Key,
  Moon,
  Sun,
  Globe,
  Mic,
  RotateCcw,
  Check,
  Info,
  Play,
  Square,
  Timer,
  Edit3,
  ChevronUp,
  ChevronDown,
  Trophy,
  AlertCircle,
  Loader2,
  ArrowRight,
  Search
} from 'lucide-react';

// =========================
// CONSTANTS & STORAGE
// =========================
const STORAGE_KEY = 'calculatorlife_state_v1';

const GEMINI_MODELS = [
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (Cepat & Hemat)' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (Paling Akurat)' },
  { id: 'gemini-3.6-flash', label: 'Gemini 3.6 Flash (Stabil)' }
];

const DEFAULT_PRESETS = [
  {
    id: 'preset_nasi',
    name: 'Nasi Putih',
    amount: 150,
    calories: 195,
    carbs: 42,
    protein: 4,
    fat: 0.4,
    healthiness: 7,
    emoji: '🍚',
    ingredients: [
      { id: 'i1', name: 'Nasi Putih Kukus', amount: 150, calories: 195, carbs: 42, protein: 4, fat: 0.4 }
    ]
  },
  {
    id: 'preset_telur',
    name: 'Telur Goreng',
    amount: 60,
    calories: 115,
    carbs: 1,
    protein: 7,
    fat: 9,
    healthiness: 6,
    emoji: '🍳',
    ingredients: [
      { id: 'i1', name: 'Telur Ayam', amount: 50, calories: 72, carbs: 0.6, protein: 6.3, fat: 4.8 },
      { id: 'i2', name: 'Minyak Goreng', amount: 5, calories: 43, carbs: 0, protein: 0, fat: 4.5 }
    ]
  },
  {
    id: 'preset_opor',
    name: 'Ayam Opor',
    amount: 140,
    calories: 265,
    carbs: 6,
    protein: 23,
    fat: 17,
    healthiness: 7,
    emoji: '🍗',
    ingredients: [
      { id: 'i1', name: 'Daging Ayam', amount: 100, calories: 175, carbs: 0, protein: 22, fat: 9 },
      { id: 'i2', name: 'Kuah Santan & Bumbu', amount: 40, calories: 90, carbs: 6, protein: 1, fat: 8 }
    ]
  },
  {
    id: 'preset_tahu',
    name: 'Tahu Goreng',
    amount: 80,
    calories: 115,
    carbs: 3,
    protein: 9,
    fat: 7.5,
    healthiness: 7,
    emoji: '🟨',
    ingredients: [
      { id: 'i1', name: 'Tahu Putih Goreng', amount: 80, calories: 115, carbs: 3, protein: 9, fat: 7.5 }
    ]
  },
  {
    id: 'preset_tempe',
    name: 'Tempe Segar / Kukus',
    amount: 75,
    calories: 145,
    carbs: 7,
    protein: 14,
    fat: 7.5,
    healthiness: 9,
    emoji: '🫘',
    ingredients: [
      { id: 'i1', name: 'Tempe Kedelai', amount: 75, calories: 145, carbs: 7, protein: 14, fat: 7.5 }
    ]
  },
  {
    id: 'preset_pisang',
    name: 'Pisang Ambon',
    amount: 118,
    calories: 105,
    carbs: 27,
    protein: 1.3,
    fat: 0.4,
    healthiness: 9,
    emoji: '🍌',
    ingredients: [
      { id: 'i1', name: 'Pisang Segar', amount: 118, calories: 105, carbs: 27, protein: 1.3, fat: 0.4 }
    ]
  }
];

const WELLNESS_ARTICLES = [
  {
    id: 'a1',
    bg: '#FCEFC7',
    emoji: '🍭',
    titleEn: 'Is Sugar Really That Bad for You?',
    titleId: 'Apakah Gula Benar-Benar Buruk?',
    bodyEn:
      'Added sugar in small portions fits into most balanced diets, especially around workouts. The key is keeping free sugars under roughly 10% of daily calories while getting most carbs from rice, fruit, oats, and whole foods.',
    bodyId:
      'Gula tambahan dalam porsi kecil masih bisa masuk ke pola makan seimbang, terutama di sekitar waktu olahraga. Usahakan membatasi gula bebas di bawah sekitar 10% kalori harian dan ambil karbohidrat utama dari nasi, buah, atau makanan utuh.'
  },
  {
    id: 'a2',
    bg: '#D4F2D2',
    emoji: '📏',
    titleEn: 'Fasting: Facts vs. Fiction',
    titleId: 'Puasa Intermiten: Fakta vs Mitos',
    bodyEn:
      'Intermittent fasting is mainly a convenient eating schedule. Fat loss or muscle gain still depends on your total daily calories and hitting your protein target consistently.',
    bodyId:
      'Intermittent fasting pada dasarnya adalah alat bantu mengatur jadwal makan. Perubahan berat badan tetap sangat ditentukan oleh total kalori harian dan kecukupan asupan protein setiap hari.'
  },
  {
    id: 'a3',
    bg: '#E8DCFA',
    emoji: '🍳',
    titleEn: 'Why Eating Slowly Helps Control Portions',
    titleId: 'Kenapa Makan Perlahan Membantu Porsi',
    bodyEn:
      'Your body takes about 15–20 minutes to register fullness hormones. Chewing calmly and putting your spoon down briefly between bites helps prevent unintentional overeating.',
    bodyId:
      'Tubuh membutuhkan sekitar 15–20 menit untuk mengirim sinyal kenyang ke otak. Mengunyah lebih pelan dan menikmati makanan membantu mencegah makan berlebih tanpa disadari.'
  },
  {
    id: 'a4',
    bg: '#D3ECFA',
    emoji: '🫐',
    titleEn: 'Smart High-Protein Snack Choices',
    titleId: 'Pilihan Camilan Tinggi Protein',
    bodyEn:
      'Pairing protein with fiber keeps hunger away longer. Boiled eggs, tempeh, Greek yogurt, roasted edamame, or a banana with peanut butter make simple, affordable snacks.',
    bodyId:
      'Menggabungkan protein dan serat membuat kenyang bertahan lebih lama. Telur rebus, tempe, pisang, atau yogurt tawar adalah camilan sederhana dan ekonomis untuk mendukung target harianmu.'
  }
];

const FASTING_PROTOCOLS = [
  { id: '12:12', fast: 12, eat: 12, label: 'Beginner' },
  { id: '14:10', fast: 14, eat: 10, label: 'Gentle' },
  { id: '16:8', fast: 16, eat: 8, label: 'Popular' },
  { id: '18:6', fast: 18, eat: 6, label: 'Deep' },
  { id: '20:4', fast: 20, eat: 4, label: 'Warrior' }
];

const ACTIVITY_LEVELS = [
  { id: 'sedentary', factor: 1.2, en: 'Sedentary (Desk / Minimal)', idLabel: 'Ringan (Banyak duduk)' },
  { id: 'light', factor: 1.375, en: 'Light (1–3 days / week)', idLabel: 'Agak aktif (1–3x / minggu)' },
  { id: 'moderate', factor: 1.55, en: 'Moderate (3–5 days / week)', idLabel: 'Sedang (3–5x / minggu)' },
  { id: 'active', factor: 1.725, en: 'Active (Daily exercise)', idLabel: 'Aktif (Olahraga harian)' }
];

const WEEKLY_PACES = [0.25, 0.5, 0.75];

// =========================
// HELPERS
// =========================
function todayKey(d = new Date()) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function parseDateKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function shiftDateKey(key, delta) {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + delta);
  return todayKey(d);
}

function formatNum(val) {
  const n = Math.round(Number(val) || 0);
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function formatComma(val) {
  const n = Math.round(Number(val) || 0);
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function formatDateHeader(key, lang) {
  const today = todayKey();
  const yesterday = shiftDateKey(today, -1);
  const d = parseDateKey(key);
  const monthNamesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthNamesId = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const months = lang === 'id' ? monthNamesId : monthNamesEn;
  const datePart = `${d.getDate()} ${months[d.getMonth()]}`;
  if (key === today) return `${lang === 'id' ? 'Hari ini' : 'Today'}, ${datePart}`;
  if (key === yesterday) return `${lang === 'id' ? 'Kemarin' : 'Yesterday'}, ${datePart}`;
  return datePart;
}

function formatShortDate(key) {
  const d = parseDateKey(key);
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function kgToLb(kg) {
  return Math.round(kg * 2.20462 * 10) / 10;
}

function mlToOz(ml) {
  return Math.round(ml * 0.033814);
}

function calcWeightDisplay(kg, metric) {
  return metric ? `${Math.round(kg * 10) / 10} kg` : `${kgToLb(kg)} lb`;
}

function getCurrentTimeLabel() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function calculateNutritionPlan(profile) {
  const weight = Math.max(30, Number(profile.currentWeight) || 55);
  const target = Math.max(30, Number(profile.targetWeight) || 65);
  const height = Math.max(120, Number(profile.heightCm) || 170);
  const age = Math.max(14, Number(profile.age) || 20);
  const sex = profile.sex === 'female' ? 'female' : 'male';
  const actObj = ACTIVITY_LEVELS.find((a) => a.id === profile.activityLevel) || ACTIVITY_LEVELS[1];
  const pace = Number(profile.weeklyPace) || 0.25;

  // Mifflin-St Jeor BMR
  const bmr = sex === 'male'
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;
  const tdee = bmr * actObj.factor;

  const diff = target - weight;
  let mode = 'maintain';
  let delta = 0;

  if (diff > 0.3) {
    mode = 'gain';
    delta = (pace * 7700) / 7;
  } else if (diff < -0.3) {
    mode = 'lose';
    delta = -(pace * 7700) / 7;
  }

  const baseCalories = Math.max(1200, Math.round(tdee + delta));

  // Macro calculation (safe sensible defaults)
  const proteinPerKg = mode === 'lose' ? 1.8 : 1.7;
  const autoProtein = Math.round(weight * proteinPerKg);
  const autoFat = Math.round((baseCalories * 0.27) / 9);
  const autoCarbs = Math.max(50, Math.round((baseCalories - autoProtein * 4 - autoFat * 9) / 4));

  if (profile.customMacrosEnabled) {
    const customCal = Math.max(1000, Number(profile.customCalories) || baseCalories);
    return {
      mode,
      tdee: Math.round(tdee),
      bmr: Math.round(bmr),
      baseCalories: customCal,
      protein: Math.max(20, Number(profile.customProtein) || autoProtein),
      carbs: Math.max(20, Number(profile.customCarbs) || autoCarbs),
      fat: Math.max(15, Number(profile.customFat) || autoFat)
    };
  }

  return {
    mode,
    tdee: Math.round(tdee),
    bmr: Math.round(bmr),
    baseCalories,
    protein: autoProtein,
    carbs: autoCarbs,
    fat: autoFat
  };
}

function defaultState() {
  const today = todayKey();
  return {
    profile: {
      startWeight: 55,
      currentWeight: 55,
      targetWeight: 65,
      heightCm: 170,
      age: 19,
      sex: 'male',
      activityLevel: 'moderate',
      weeklyPace: 0.25,
      waterGoalMl: 2500,
      stepGoal: 10000,
      customMacrosEnabled: false,
      customCalories: 2562,
      customProtein: 94,
      customCarbs: 280,
      customFat: 75
    },
    settings: {
      darkMode: false,
      language: 'id',
      metric: true,
      addBurnedCalories: true,
      notifications: false,
      geminiApiKey: '',
      geminiModel: 'gemini-3.5-flash-lite'
    },
    logs: {},
    weightHistory: [
      { id: 'w_init', date: today, weight: 55 }
    ],
    presets: DEFAULT_PRESETS,
    fasting: {
      active: false,
      startTime: null,
      protocolId: '16:8',
      history: []
    },
    bannerDismissedDate: null
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const def = defaultState();
    return {
      ...def,
      ...parsed,
      profile: { ...def.profile, ...(parsed.profile || {}) },
      settings: { ...def.settings, ...(parsed.settings || {}) },
      fasting: { ...def.fasting, ...(parsed.fasting || {}) },
      logs: parsed.logs || {},
      weightHistory: Array.isArray(parsed.weightHistory) && parsed.weightHistory.length ? parsed.weightHistory : def.weightHistory,
      presets: Array.isArray(parsed.presets) && parsed.presets.length ? parsed.presets : def.presets
    };
  } catch {
    return defaultState();
  }
}

function compressImageToBase64(file, maxDim = 1024, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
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
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve({ dataUrl, base64: dataUrl.split(',')[1], mimeType: 'image/jpeg' });
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function sumIngredients(ingredients) {
  return ingredients.reduce(
    (acc, item) => ({
      amount: Math.round((acc.amount + (Number(item.amount) || 0)) * 10) / 10,
      calories: Math.round(acc.calories + (Number(item.calories) || 0)),
      carbs: Math.round((acc.carbs + (Number(item.carbs) || 0)) * 10) / 10,
      protein: Math.round((acc.protein + (Number(item.protein) || 0)) * 10) / 10,
      fat: Math.round((acc.fat + (Number(item.fat) || 0)) * 10) / 10
    }),
    { amount: 0, calories: 0, carbs: 0, protein: 0, fat: 0 }
  );
}

// =========================
// TRANSLATIONS
// =========================
const T = {
  en: {
    left: 'Left',
    eaten: 'Eaten',
    belowTarget: 'Below target',
    onTarget: 'On target',
    overTarget: 'Over target',
    goalLabel: 'Goal',
    bannerHigher: 'GOAL IS HIGHER TODAY!',
    learnMore: 'Learn more',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
    loggedFood: 'Logged Food',
    emptyTitle: "Looks like it's empty here",
    emptySub: 'Tap + to add your first meal today',
    waterIntake: 'Water Intake',
    addWater: '+ Add Water',
    addMeal: '+ Add Meal',
    home: 'Home',
    fasting: 'Fasting',
    weight: 'Weight',
    wellness: 'Wellness',
    muscleGain: 'Muscle Gain',
    weightLoss: 'Weight Loss',
    maintenance: 'Maintenance',
    aboutGoalTitle: 'About Calorie Goal',
    howCalculated: "How today's goal is calculated",
    baseGoal: 'Base calorie goal',
    burnedCalories: 'Burned calories',
    plannedCheat: 'Planned cheat meal',
    todayGoal: "Today's calorie goal",
    youveGained: "YOU'VE GAINED",
    youveLost: "YOU'VE LOST",
    currentWeight: 'CURRENT WEIGHT',
    goalReached: 'GOAL REACHED',
    weightProgress: 'Weight Progress',
    days: 'Days',
    months: 'Months',
    yourWeight: 'Your Weight',
    weightGoal: 'Weight Goal',
    history: 'History',
    logWeight: '+ Log Weight',
    todaysHealth: "Today's Health",
    steps: 'STEPS',
    activity: 'ACTIVITY',
    caloriesBurned: 'Calories burned',
    settings: 'Settings',
    daysTracking: 'DAYS OF TRACKING CALORIES',
    daysAchieved: 'DAYS WITH GOAL ACHIEVED',
    viewStats: 'View Statistics',
    healthData: 'Health Data',
    nutritionGoals: 'Nutrition Goals',
    appSettings: 'App Settings',
    beginAgain: 'Begin Again',
    burnedSub: 'Add activity to your daily goal',
    metricSys: 'Metric system',
    metricSub: 'Turn off to use imperial units',
    darkMode: 'Dark mode',
    darkSub: 'Comfortable theme for night use',
    language: 'Language',
    speech: 'Voice Input',
    statistics: 'Statistics',
    currentStreak: 'CURRENT STREAK',
    longestStreak: 'LONGEST STREAK',
    dailyCalIntake: 'Daily Calorie Intake',
    activityBurned: 'Activity Calories Burned',
    dailyWaterIntake: 'Daily Water Intake',
    weekdays: 'Weekdays',
    cheatMeal: 'Cheat Meal',
    trackWater: 'Track Water',
    statsEmpty: 'Your stats will show up here',
    statsEmptySub: 'Track your first water intake to see your progress',
    daysStreak: 'days streak',
    streakSubZero: "Well it's still a good start!",
    streakSubPos: 'Keep showing up every day!',
    continueBtn: 'Continue',
    caloriesMacros: 'Calories & Macros',
    amount: 'AMOUNT',
    calories: 'CALORIES',
    ingredients: 'Ingredients',
    logFood: 'Log Food',
    saveChanges: 'Save Changes',
    healthiness: 'Healthiness'
  },
  id: {
    left: 'Sisa',
    eaten: 'Masuk',
    belowTarget: 'Di bawah target',
    onTarget: 'Sesuai target',
    overTarget: 'Melebihi target',
    goalLabel: 'Target',
    bannerHigher: 'TARGET LEBIH TINGGI HARI INI!',
    learnMore: 'Selengkapnya',
    protein: 'Protein',
    carbs: 'Karbo',
    fat: 'Lemak',
    loggedFood: 'Catatan Makanan',
    emptyTitle: 'Masih kosong di sini',
    emptySub: 'Ketuk + untuk mencatat makanan pertamamu',
    waterIntake: 'Asupan Air',
    addWater: '+ Tambah Air',
    addMeal: '+ Catat Makan',
    home: 'Beranda',
    fasting: 'Puasa',
    weight: 'Berat',
    wellness: 'Bugar',
    muscleGain: 'Naik Massa',
    weightLoss: 'Defisit Berat',
    maintenance: 'Jaga Berat',
    aboutGoalTitle: 'Tentang Target Kalori',
    howCalculated: 'Cara target hari ini dihitung',
    baseGoal: 'Target kalori dasar',
    burnedCalories: 'Kalori terbakar',
    plannedCheat: 'Cheat meal terencana',
    todayGoal: 'Target kalori hari ini',
    youveGained: 'KENAIKAN',
    youveLost: 'PENURUNAN',
    currentWeight: 'BERAT SAAT INI',
    goalReached: 'TARGET TERCAPAI',
    weightProgress: 'Progres Berat Badan',
    days: 'Hari',
    months: 'Bulan',
    yourWeight: 'Berat Kamu',
    weightGoal: 'Target Berat',
    history: 'Riwayat',
    logWeight: '+ Catat Berat',
    todaysHealth: 'Kesehatan Hari Ini',
    steps: 'LANGKAH',
    activity: 'AKTIVITAS',
    caloriesBurned: 'Kalori terbakar',
    settings: 'Pengaturan',
    daysTracking: 'HARI MENCATAT KALORI',
    daysAchieved: 'HARI TARGET TERCAPAI',
    viewStats: 'Lihat Statistik',
    healthData: 'Data Kesehatan',
    nutritionGoals: 'Target Nutrisi',
    appSettings: 'Pengaturan Aplikasi',
    beginAgain: 'Reset Semua Data',
    burnedSub: 'Tambahkan aktivitas ke target harian',
    metricSys: 'Sistem metrik',
    metricSub: 'Matikan untuk satuan imperial (lb/oz)',
    darkMode: 'Mode gelap',
    darkSub: 'Tampilan nyaman untuk malam hari',
    language: 'Bahasa',
    speech: 'Input Suara',
    statistics: 'Statistik',
    currentStreak: 'STREAK SAAT INI',
    longestStreak: 'STREAK TERLAMA',
    dailyCalIntake: 'Asupan Kalori Harian',
    activityBurned: 'Kalori Aktivitas Terbakar',
    dailyWaterIntake: 'Asupan Air Harian',
    weekdays: 'Harian',
    cheatMeal: 'Cheat Meal',
    trackWater: 'Catat Air',
    statsEmpty: 'Statistikmu akan muncul di sini',
    statsEmptySub: 'Catat minum air pertamamu untuk melihat progres',
    daysStreak: 'hari beruntun',
    streakSubZero: 'Awal yang bagus, yuk mulai catat!',
    streakSubPos: 'Mantap, pertahankan konsistensimu!',
    continueBtn: 'Lanjutkan',
    caloriesMacros: 'Kalori & Makro',
    amount: 'PORSI',
    calories: 'KALORI',
    ingredients: 'Komposisi Bahan',
    logFood: 'Simpan Makanan',
    saveChanges: 'Simpan Perubahan',
    healthiness: 'Skor Sehat'
  }
};

// =========================
// UI PRIMITIVES
// =========================
function AnimatedNumber({ value, formatter = formatNum }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;
    const duration = 380;
    const t0 = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      setDisplay(start + (end - start) * ease);
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        prevRef.current = end;
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{formatter(display)}</>;
}

function AnimatedSheet({ open, onClose, dark, children, fullScreen = false, maxHeight = '92vh' }) {
  const [visible, setVisible] = useState(open);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      setClosing(false);
    } else if (visible) {
      setClosing(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setClosing(false);
      }, 240);
      return () => clearTimeout(timer);
    }
  }, [open, visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center ${closing ? 'sheet-backdrop-out' : 'sheet-backdrop-in'}`}
      style={{ backgroundColor: 'rgba(0,0,0,0.42)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-[430px] overflow-hidden shadow-2xl ${fullScreen ? 'h-full rounded-none' : 'rounded-t-[30px]'
          } ${closing ? 'sheet-panel-out' : 'sheet-panel-in'} ${dark ? 'bg-[#161618] text-white' : 'bg-white text-[#1C1C1E]'
          }`}
        style={{
          maxHeight: fullScreen ? '100%' : maxHeight,
          paddingBottom: 'env(safe-area-inset-bottom)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-[30px] w-[52px] shrink-0 items-center rounded-full transition-colors duration-200 ${checked ? 'bg-[#48B84E]' : 'bg-[#D9D9DE]'
        }`}
    >
      <span
        className={`inline-block h-[24px] w-[24px] transform rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? 'translate-x-[25px]' : 'translate-x-[3px]'
          }`}
      />
    </button>
  );
}

function ChickMascot({ celebrate, mood = 'idle' }) {
  return (
    <div className={`relative select-none ${celebrate ? 'chick-celebrate' : 'chick-bob'}`}>
      <svg width="122" height="122" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="chickBody" cx="45%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FFF08A" />
            <stop offset="65%" stopColor="#FFD23F" />
            <stop offset="100%" stopColor="#EAA81A" />
          </radialGradient>
          <radialGradient id="chickBelly" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFF9C4" />
            <stop offset="100%" stopColor="#FFE169" stopOpacity="0.2" />
          </radialGradient>
          <linearGradient id="forkMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5E7EB" />
            <stop offset="50%" stopColor="#9CA3AF" />
            <stop offset="100%" stopColor="#D1D5DB" />
          </linearGradient>
        </defs>
        {/* Ground Shadow */}
        <ellipse cx="66" cy="124" rx="34" ry="7" fill="rgba(0,0,0,0.08)" />
        {/* Feet */}
        <ellipse cx="52" cy="119" rx="11" ry="5" fill="#EA8C2A" />
        <ellipse cx="80" cy="119" rx="11" ry="5" fill="#EA8C2A" />
        {/* Main fluffy body */}
        <ellipse cx="66" cy="78" rx="40" ry="43" fill="url(#chickBody)" />
        {/* Head tuft */}
        <path d="M58 37C59 29 66 28 67 35C69 27 76 30 74 37" fill="#FFE45E" stroke="#F4C430" strokeWidth="1.5" strokeLinecap="round" />
        {/* Belly highlight */}
        <ellipse cx="66" cy="91" rx="26" ry="23" fill="url(#chickBelly)" />
        {/* Left wing */}
        <ellipse cx="29" cy="84" rx="10" ry="20" transform="rotate(14 29 84)" fill="#F9C92B" />
        {/* Right wing holding fork */}
        <ellipse cx="101" cy="83" rx="10" ry="20" transform="rotate(-16 101 83)" fill="#F9C92B" />
        {/* Silver Fork */}
        <g transform="rotate(18 112 72)">
          <rect x="109" y="54" width="5" height="52" rx="2.5" fill="url(#forkMetal)" />
          <path d="M104 38V50C104 54 119 54 119 50V38" fill="none" stroke="#9CA3AF" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="108" y1="38" x2="108" y2="51" stroke="#D1D5DB" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="111.5" y1="38" x2="111.5" y2="52" stroke="#9CA3AF" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="115" y1="38" x2="115" y2="51" stroke="#D1D5DB" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        {/* Eyes */}
        <ellipse cx="52" cy="58" rx="6.8" ry="8" fill="#1F1F22" />
        <circle cx="50" cy="55" r="2.6" fill="#FFFFFF" />
        <circle cx="54.5" cy="60.5" r="1.2" fill="#FFFFFF" opacity="0.7" />
        <ellipse cx="80" cy="58" rx="6.8" ry="8" fill="#1F1F22" />
        <circle cx="78" cy="55" r="2.6" fill="#FFFFFF" />
        <circle cx="82.5" cy="60.5" r="1.2" fill="#FFFFFF" opacity="0.7" />
        {/* Cheeks */}
        <ellipse cx="42" cy="67" rx="5.5" ry="3.2" fill="#FF9F7A" opacity={mood === 'over' ? 0.65 : 0.4} />
        <ellipse cx="90" cy="67" rx="5.5" ry="3.2" fill="#FF9F7A" opacity={mood === 'over' ? 0.65 : 0.4} />
        {/* Beak */}
        <path d="M55 68C58 63 74 63 77 68C79 72 72 77 66 77C60 77 53 72 55 68Z" fill="#F2852E" />
        <path d="M57 69C61 71 71 71 75 69" stroke="#D1641A" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// =========================
// MAIN APP
// =========================
export default function App() {
  const [state, setState] = useState(loadState);
  const [activeTab, setActiveTab] = useState('home'); // home | fasting | weight | wellness
  const [selectedDate, setSelectedDate] = useState(todayKey());
  const [heroMode, setHeroMode] = useState('left'); // left | eaten
  const [macroSlide, setMacroSlide] = useState(0);
  const [celebrate, setCelebrate] = useState(false);

  // Overlays & Sheets
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showAboutGoal, setShowAboutGoal] = useState(false);
  const [showWaterModal, setShowWaterModal] = useState(false);
  const [showWeightModal, setShowWeightModal] = useState(false);
  const [showWeightGoalModal, setShowWeightGoalModal] = useState(false);
  const [showNutritionModal, setShowNutritionModal] = useState(false);
  const [showStepsModal, setShowStepsModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showApiModal, setShowApiModal] = useState(false);
  const [showStreak, setShowStreak] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showManualModal, setShowManualModal] = useState(false);
  const [showPresetModal, setShowPresetModal] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [foodDetail, setFoodDetail] = useState(null); // { isNew, meal, originalBaseIngredients }

  // Sub-states
  const [weightChartMode, setWeightChartMode] = useState('days');
  const [aiScanning, setAiScanning] = useState(false);
  const [aiError, setAiError] = useState('');
  const [toast, setToast] = useState('');
  const [nowTick, setNowTick] = useState(Date.now());
  const [searchPreset, setSearchPreset] = useState('');

  // Form inputs
  const [waterCustom, setWaterCustom] = useState('250');
  const [weightInput, setWeightInput] = useState(String(state.profile.currentWeight));
  const [stepperPairs, setStepperPairs] = useState('500');
  const [stepsDirect, setStepsDirect] = useState('');
  const [activityLabel, setActivityLabel] = useState('Mini Stepper');
  const [activityMins, setActivityMins] = useState('20');
  const [activityKcal, setActivityKcal] = useState('120');
  const [apiKeyDraft, setApiKeyDraft] = useState(state.settings.geminiApiKey);
  const [apiModelDraft, setApiModelDraft] = useState(state.settings.geminiModel);

  const [manualForm, setManualForm] = useState({
    name: '',
    amount: '150',
    calories: '250',
    carbs: '25',
    protein: '18',
    fat: '8',
    healthiness: '7',
    slot: 'Lunch',
    emoji: '🍽️'
  });

  const [goalDraft, setGoalDraft] = useState({ ...state.profile });

  const cameraRef = useRef(null);
  const galleryRef = useRef(null);
  const touchStartX = useRef(null);

  const dark = state.settings.darkMode;
  const lang = state.settings.language;
  const metric = state.settings.metric;
  const t = T[lang] || T.id;

  // Persist state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  // Fasting ticker
  useEffect(() => {
    if (!state.fasting.active) return;
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [state.fasting.active]);

  // Sync toast auto-dismiss
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  const showToast = (msg) => setToast(msg);

  // Day log helper
  const currentDayLog = useMemo(() => {
    const existing = state.logs[selectedDate];
    return {
      meals: existing?.meals || [],
      waterMl: existing?.waterMl || 0,
      steps: existing?.steps || 0,
      burnedKcal: existing?.burnedKcal || 0,
      cheatMealKcal: existing?.cheatMealKcal || 0,
      activities: existing?.activities || []
    };
  }, [state.logs, selectedDate]);

  const updateDayLog = (dateKey, updater) => {
    setState((prev) => {
      const cur = prev.logs[dateKey] || {
        meals: [],
        waterMl: 0,
        steps: 0,
        burnedKcal: 0,
        cheatMealKcal: 0,
        activities: []
      };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [dateKey]: updater(cur)
        }
      };
    });
  };

  // Nutrition Plan
  const plan = useMemo(() => calculateNutritionPlan(state.profile), [state.profile]);
  const addedBurned = state.settings.addBurnedCalories ? currentDayLog.burnedKcal : 0;
  const effectiveGoal = plan.baseCalories + addedBurned + currentDayLog.cheatMealKcal;
  const minGoal = effectiveGoal;
  const maxGoal = effectiveGoal + 250;

  const totals = useMemo(() => {
    return currentDayLog.meals.reduce(
      (acc, m) => ({
        calories: acc.calories + (Number(m.calories) || 0),
        protein: acc.protein + (Number(m.protein) || 0),
        carbs: acc.carbs + (Number(m.carbs) || 0),
        fat: acc.fat + (Number(m.fat) || 0)
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [currentDayLog.meals]);

  const caloriesLeft = Math.max(0, effectiveGoal - Math.round(totals.calories));
  const goalStatus =
    totals.calories < minGoal ? 'below' : totals.calories <= maxGoal ? 'on' : 'over';

  const statusMeta = {
    below: { color: '#48B84E', text: t.belowTarget },
    on: { color: '#48B84E', text: t.onTarget },
    over: { color: '#F5B014', text: t.overTarget }
  }[goalStatus];

  const modeLabel =
    plan.mode === 'gain' ? t.muscleGain : plan.mode === 'lose' ? t.weightLoss : t.maintenance;

  // Statistics & Streaks
  const stats = useMemo(() => {
    const keys = Object.keys(state.logs);
    const trackingDays = keys.filter((k) => (state.logs[k]?.meals || []).length > 0).sort();
    const achievedDays = trackingDays.filter((k) => {
      const log = state.logs[k];
      const cal = (log.meals || []).reduce((s, m) => s + (Number(m.calories) || 0), 0);
      const goal = plan.baseCalories + (state.settings.addBurnedCalories ? log.burnedKcal || 0 : 0) + (log.cheatMealKcal || 0);
      return cal >= goal * 0.9 && cal <= goal + 300;
    });

    // Current streak ending today or yesterday
    let currentStreak = 0;
    let cursor = todayKey();
    if (!trackingDays.includes(cursor)) {
      cursor = shiftDateKey(cursor, -1);
    }
    while (trackingDays.includes(cursor)) {
      currentStreak++;
      cursor = shiftDateKey(cursor, -1);
    }

    // Longest streak
    let longest = 0;
    let run = 0;
    let prev = null;
    for (const k of trackingDays) {
      if (prev && shiftDateKey(prev, 1) === k) {
        run++;
      } else {
        run = 1;
      }
      if (run > longest) longest = run;
      prev = k;
    }

    return {
      totalTrackingDays: trackingDays.length,
      totalAchievedDays: achievedDays.length,
      currentStreak,
      longestStreak: longest,
      trackingSet: new Set(trackingDays)
    };
  }, [state.logs, plan.baseCalories, state.settings.addBurnedCalories]);

  // Last 7 days array
  const last7Days = useMemo(() => {
    const arr = [];
    for (let i = 6; i >= 0; i--) {
      arr.push(shiftDateKey(selectedDate, -i));
    }
    return arr;
  }, [selectedDate]);

  // Actions
  const triggerCelebrate = () => {
    setCelebrate(true);
    setTimeout(() => setCelebrate(false), 650);
  };

  const handleAddWater = (ml) => {
    updateDayLog(selectedDate, (cur) => ({
      ...cur,
      waterMl: Math.max(0, (cur.waterMl || 0) + ml)
    }));
    showToast(ml > 0 ? `+${metric ? `${ml} ml` : `${mlToOz(ml)} oz`}` : `${metric ? `${ml} ml` : `${mlToOz(ml)} oz`}`);
  };

  const handleOpenFoodEditor = (meal, isNew = false) => {
    const baseIngs = (meal.ingredients && meal.ingredients.length
      ? meal.ingredients
      : [
        {
          id: 'main',
          name: meal.name,
          amount: meal.amount || 100,
          calories: meal.calories || 0,
          carbs: meal.carbs || 0,
          protein: meal.protein || 0,
          fat: meal.fat || 0
        }
      ]
    ).map((ig, idx) => ({ ...ig, id: ig.id || `ing_${idx}_${Date.now()}` }));

    setFoodDetail({
      isNew,
      meal: {
        ...meal,
        id: meal.id || `meal_${Date.now()}`,
        time: meal.time || getCurrentTimeLabel(),
        slot: meal.slot || 'Lunch',
        healthiness: Number(meal.healthiness) || 6,
        ingredients: baseIngs
      },
      scale: 1,
      baseIngredients: baseIngs
    });
  };

  const handleSaveFoodDetail = () => {
    if (!foodDetail) return;
    const sum = sumIngredients(foodDetail.meal.ingredients);
    const saved = {
      ...foodDetail.meal,
      amount: sum.amount || foodDetail.meal.amount || 0,
      calories: sum.calories,
      carbs: sum.carbs,
      protein: sum.protein,
      fat: sum.fat
    };
    updateDayLog(selectedDate, (cur) => {
      const exists = cur.meals.some((m) => m.id === saved.id);
      return {
        ...cur,
        meals: exists
          ? cur.meals.map((m) => (m.id === saved.id ? saved : m))
          : [saved, ...cur.meals]
      };
    });
    setFoodDetail(null);
    triggerCelebrate();
    showToast(lang === 'id' ? 'Makanan dicatat!' : 'Meal logged!');
  };

  const handleDeleteMeal = (mealId) => {
    updateDayLog(selectedDate, (cur) => ({
      ...cur,
      meals: cur.meals.filter((m) => m.id !== mealId)
    }));
    setFoodDetail(null);
    showToast(lang === 'id' ? 'Makanan dihapus' : 'Meal deleted');
  };

  const handleBookmarkPreset = (meal) => {
    const sum = sumIngredients(meal.ingredients || []);
    const preset = {
      id: `preset_${Date.now()}`,
      name: meal.name,
      amount: sum.amount || meal.amount || 100,
      calories: sum.calories || meal.calories || 0,
      carbs: sum.carbs || meal.carbs || 0,
      protein: sum.protein || meal.protein || 0,
      fat: sum.fat || meal.fat || 0,
      healthiness: meal.healthiness || 7,
      emoji: meal.emoji || '🍽️',
      ingredients: meal.ingredients || []
    };
    setState((prev) => ({
      ...prev,
      presets: [preset, ...prev.presets]
    }));
    showToast(lang === 'id' ? 'Disimpan ke Preset Cepat!' : 'Saved to Quick Presets!');
  };

  const handleFoodPhoto = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setShowAddMenu(false);

    if (!state.settings.geminiApiKey.trim()) {
      setShowApiModal(true);
      showToast(lang === 'id' ? 'Pasang Gemini API Key dulu ya!' : 'Please add your Gemini API Key first');
      return;
    }

    setAiScanning(true);
    setAiError('');
    try {
      const { dataUrl, base64, mimeType } = await compressImageToBase64(file);
      const modelId = state.settings.geminiModel || 'gemini-3.5-flash-lite';
      const prompt = `Analyze this food photo and estimate realistic nutrition values. Respond strictly in JSON with this exact schema:
{
  "name": "short food title in ${lang === 'id' ? 'Indonesian' : 'English'}",
  "healthiness": 7,
  "emoji": "🍛",
  "ingredients": [
    { "name": "ingredient name", "amount": 120, "calories": 240, "carbs": 0, "protein": 28, "fat": 10 }
  ]
}
All amounts in grams, calories in kcal, macros in grams.`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(state.settings.geminiApiKey.trim())}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: prompt },
                  { inline_data: { mime_type: mimeType, data: base64 } }
                ]
              }
            ],
            generationConfig: {
              responseMimeType: 'application/json'
            }
          })
        }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errText.slice(0, 140)}`);
      }
      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const cleaned = rawText.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      const ings = Array.isArray(parsed.ingredients) && parsed.ingredients.length
        ? parsed.ingredients.map((ig, i) => ({
          id: `ai_${i}_${Date.now()}`,
          name: String(ig.name || 'Item'),
          amount: Number(ig.amount) || 50,
          calories: Math.round(Number(ig.calories) || 0),
          carbs: Math.round((Number(ig.carbs) || 0) * 10) / 10,
          protein: Math.round((Number(ig.protein) || 0) * 10) / 10,
          fat: Math.round((Number(ig.fat) || 0) * 10) / 10
        }))
        : [{ id: 'ai_0', name: parsed.name || 'Food', amount: 150, calories: 250, carbs: 25, protein: 12, fat: 10 }];
      const sum = sumIngredients(ings);

      handleOpenFoodEditor(
        {
          name: parsed.name || (lang === 'id' ? 'Makanan Terdeteksi' : 'Detected Meal'),
          amount: sum.amount,
          calories: sum.calories,
          carbs: sum.carbs,
          protein: sum.protein,
          fat: sum.fat,
          healthiness: Math.min(10, Math.max(1, Math.round(Number(parsed.healthiness) || 6))),
          emoji: parsed.emoji || '🍽️',
          imageUrl: dataUrl,
          ingredients: ings
        },
        true
      );
    } catch (err) {
      setAiError(err.message || 'Gagal memindai foto makanan.');
    } finally {
      setAiScanning(false);
    }
  };

  const handleLogWeight = () => {
    const val = parseFloat(weightInput);
    if (isNaN(val) || val < 25 || val > 300) return;
    const rounded = Math.round(val * 10) / 10;
    const kgVal = metric ? rounded : Math.round((rounded / 2.20462) * 10) / 10;
    setState((prev) => {
      const rest = prev.weightHistory.filter((w) => w.date !== selectedDate);
      const nextHist = [...rest, { id: `w_${Date.now()}`, date: selectedDate, weight: kgVal }].sort((a, b) =>
        a.date.localeCompare(b.date)
      );
      return {
        ...prev,
        weightHistory: nextHist,
        profile: {
          ...prev.profile,
          currentWeight: kgVal
        }
      };
    });
    setShowWeightModal(false);
    showToast(lang === 'id' ? 'Berat badan tersimpan!' : 'Weight logged!');
  };

  const handleAddStepperSteps = () => {
    const pairs = parseInt(stepperPairs, 10) || 0;
    const direct = parseInt(stepsDirect, 10) || 0;
    const totalAdded = pairs * 2 + direct;
    if (totalAdded <= 0) return;
    const estBurned = Math.round(totalAdded * 0.045);
    updateDayLog(selectedDate, (cur) => ({
      ...cur,
      steps: (cur.steps || 0) + totalAdded,
      burnedKcal: (cur.burnedKcal || 0) + estBurned
    }));
    setStepsDirect('');
    setShowStepsModal(false);
    showToast(`+${formatNum(totalAdded)} ${lang === 'id' ? 'langkah' : 'steps'} (+${estBurned} kcal)`);
  };

  const handleAddActivity = () => {
    const kcal = Math.max(0, parseInt(activityKcal, 10) || 0);
    const mins = Math.max(1, parseInt(activityMins, 10) || 1);
    if (kcal <= 0) return;
    updateDayLog(selectedDate, (cur) => ({
      ...cur,
      burnedKcal: (cur.burnedKcal || 0) + kcal,
      activities: [
        { id: `act_${Date.now()}`, label: activityLabel || 'Workout', mins, kcal, time: getCurrentTimeLabel() },
        ...(cur.activities || [])
      ]
    }));
    setShowActivityModal(false);
    showToast(`+${kcal} kcal ${lang === 'id' ? 'terbakar' : 'burned'}`);
  };

  const handleSaveManualMeal = () => {
    if (!manualForm.name.trim()) return;
    const meal = {
      name: manualForm.name.trim(),
      amount: Number(manualForm.amount) || 100,
      calories: Math.round(Number(manualForm.calories) || 0),
      carbs: Number(manualForm.carbs) || 0,
      protein: Number(manualForm.protein) || 0,
      fat: Number(manualForm.fat) || 0,
      healthiness: Math.min(10, Math.max(1, Number(manualForm.healthiness) || 6)),
      slot: manualForm.slot,
      emoji: manualForm.emoji || '🍽️',
      time: getCurrentTimeLabel(),
      ingredients: [
        {
          id: `man_${Date.now()}`,
          name: manualForm.name.trim(),
          amount: Number(manualForm.amount) || 100,
          calories: Math.round(Number(manualForm.calories) || 0),
          carbs: Number(manualForm.carbs) || 0,
          protein: Number(manualForm.protein) || 0,
          fat: Number(manualForm.fat) || 0
        }
      ]
    };
    updateDayLog(selectedDate, (cur) => ({
      ...cur,
      meals: [{ ...meal, id: `meal_${Date.now()}` }, ...cur.meals]
    }));
    setShowManualModal(false);
    setManualForm({ ...manualForm, name: '' });
    triggerCelebrate();
    showToast(lang === 'id' ? 'Makanan dicatat!' : 'Meal logged!');
  };

  const handleToggleFasting = () => {
    if (state.fasting.active) {
      const elapsedHrs = Math.max(0.1, (Date.now() - state.fasting.startTime) / 3600000);
      setState((prev) => ({
        ...prev,
        fasting: {
          ...prev.fasting,
          active: false,
          startTime: null,
          history: [
            {
              id: `f_${Date.now()}`,
              protocolId: prev.fasting.protocolId,
              hours: Math.round(elapsedHrs * 10) / 10,
              endedAt: new Date().toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', {
                day: '2-digit',
                month: 'short'
              })
            },
            ...(prev.fasting.history || []).slice(0, 14)
          ]
        }
      }));
      showToast(lang === 'id' ? 'Sesi puasa selesai!' : 'Fast ended!');
    } else {
      setState((prev) => ({
        ...prev,
        fasting: { ...prev.fasting, active: true, startTime: Date.now() }
      }));
      showToast(lang === 'id' ? 'Puasa dimulai!' : 'Fast started!');
    }
  };

  // Weight progress calculation
  const startW = state.profile.startWeight || 55;
  const curW = state.profile.currentWeight || 55;
  const tarW = state.profile.targetWeight || 65;
  const totalDeltaNeeded = Math.abs(tarW - startW);
  const weightDelta = Math.round((curW - startW) * 10) / 10;
  const progressPct =
    totalDeltaNeeded < 0.1
      ? 100
      : tarW >= startW
        ? Math.min(100, Math.max(0, Math.round(((curW - startW) / totalDeltaNeeded) * 100)))
        : Math.min(100, Math.max(0, Math.round(((startW - curW) / totalDeltaNeeded) * 100)));

  // Active Theme Classes
  const bgPage = dark ? 'bg-[#0F0F11] text-[#F5F5F7]' : 'bg-[#F4F6F8] text-[#1C1C1E]';
  const cardBg = dark ? 'bg-[#1C1C1F] border border-white/5' : 'bg-white shadow-[0_6px_24px_rgba(15,23,42,0.04)]';
  const mutedText = dark ? 'text-[#9A9AA2]' : 'text-[#8C8F96]';
  const softPill = dark ? 'bg-[#28282C]' : 'bg-[#F0F2F5]';

  // Tab index for sliding bottom nav pill
  const tabs = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'fasting', label: t.fasting, icon: Utensils },
    { id: 'weight', label: t.weight, icon: Scale },
    { id: 'wellness', label: t.wellness, icon: Heart }
  ];
  const tabIdx = Math.max(0, tabs.findIndex((tb) => tb.id === activeTab));

  // Segmented Goal Bar metrics
  const barCap = Math.max(maxGoal * 1.18, totals.calories * 1.05, 1);
  const greenWidthPct = (minGoal / barCap) * 100;
  const stripeWidthPct = ((maxGoal - minGoal) / barCap) * 100;
  const amberWidthPct = 100 - greenWidthPct - stripeWidthPct;
  const eatenMarkerPct = Math.min(98, Math.max(1, (totals.calories / barCap) * 100));

  // Show higher goal banner if not dismissed today
  const showGoalBanner =
    state.bannerDismissedDate !== selectedDate &&
    (plan.mode === 'gain' || addedBurned > 0 || currentDayLog.cheatMealKcal > 0);

  // Macro Carousel Touch
  const handleCarouselTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleCarouselTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx < -40) setMacroSlide((s) => Math.min(2, s + 1));
    else if (dx > 40) setMacroSlide((s) => Math.max(0, s - 1));
    touchStartX.current = null;
  };

  // Fasting timer calc
  const activeProto = FASTING_PROTOCOLS.find((p) => p.id === state.fasting.protocolId) || FASTING_PROTOCOLS[2];
  const fastTargetMs = activeProto.fast * 3600000;
  const fastElapsedMs = state.fasting.active && state.fasting.startTime ? Math.max(0, nowTick - state.fasting.startTime) : 0;
  const fastPct = Math.min(100, (fastElapsedMs / fastTargetMs) * 100);
  const fastHours = Math.floor(fastElapsedMs / 3600000);
  const fastMins = Math.floor((fastElapsedMs % 3600000) / 60000);
  const fastSecs = Math.floor((fastElapsedMs % 60000) / 1000);

  // =========================
  // RENDER HELPERS
  // =========================
  const renderWeightChart = () => {
    const hist = [...state.weightHistory].sort((a, b) => a.date.localeCompare(b.date));
    const displayPts =
      weightChartMode === 'days' ? hist.slice(-7) : hist.slice(-12);
    const vals = [...displayPts.map((d) => (metric ? d.weight : kgToLb(d.weight))), metric ? tarW : kgToLb(tarW)];
    const minV = Math.floor((Math.min(...vals) - 2) * 10) / 10;
    const maxV = Math.ceil((Math.max(...vals) + 2) * 10) / 10;
    const span = Math.max(4, maxV - minV);

    const W = 320;
    const H = 185;
    const padL = 36;
    const padR = 14;
    const padT = 14;
    const padB = 28;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const yOf = (v) => padT + innerH - ((v - minV) / span) * innerH;
    const goalVal = metric ? tarW : kgToLb(tarW);
    const goalY = yOf(goalVal);

    const labels = last7Days;
    const points = displayPts.map((pt, i) => {
      const val = metric ? pt.weight : kgToLb(pt.weight);
      const x =
        displayPts.length === 1
          ? padL + innerW * 0.5
          : padL + (i / (displayPts.length - 1)) * innerW;
      return { x, y: yOf(val), val, date: pt.date };
    });

    const gridSteps = 5;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible">
        {Array.from({ length: gridSteps + 1 }).map((_, idx) => {
          const val = minV + (span / gridSteps) * (gridSteps - idx);
          const y = yOf(val);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={dark ? '#2D2D32' : '#ECEEF1'}
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill={dark ? '#8E8E93' : '#9CA3AF'}
              >
                {val.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Vertical left axis */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + innerH} stroke={dark ? '#3E3E44' : '#D1D5DB'} strokeWidth="1" />

        {/* Dashed goal line */}
        <line
          x1={padL}
          y1={goalY}
          x2={W - padR}
          y2={goalY}
          stroke="#C87575"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Line connecting points */}
        {points.length > 1 && (
          <polyline
            fill="none"
            stroke="#7B82F6"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points.map((p) => `${p.x},${p.y}`).join(' ')}
          />
        )}

        {/* Dots */}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="5.5"
            fill="#7B82F6"
            stroke={dark ? '#1C1C1F' : '#FFFFFF'}
            strokeWidth="2"
          />
        ))}

        {/* X labels */}
        {weightChartMode === 'days'
          ? labels.map((dk, idx) => {
            const x = padL + (idx / (labels.length - 1)) * innerW;
            const isSelected = dk === selectedDate;
            return (
              <text
                key={dk}
                x={x}
                y={H - 8}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight={isSelected ? '700' : '400'}
                fill={isSelected ? (dark ? '#FFFFFF' : '#1C1C1E') : '#9CA3AF'}
              >
                {formatShortDate(dk)}
              </text>
            );
          })
          : points.map((p, idx) => (
            <text
              key={idx}
              x={p.x}
              y={H - 8}
              textAnchor="middle"
              fontSize="9.5"
              fill="#9CA3AF"
            >
              {formatShortDate(p.date)}
            </text>
          ))}
      </svg>
    );
  };

  const renderStatBarChart = (dataPoints, color, stripeId, goalValue, emptyState = null) => {
    const maxVal = Math.max(goalValue * 1.15, ...dataPoints.map((d) => d.value), 100);
    const W = 320;
    const H = 165;
    const padL = 42;
    const padR = 10;
    const padT = 12;
    const padB = 24;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const yOf = (v) => padT + innerH - (v / maxVal) * innerH;
    const barW = 20;

    return (
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
          <defs>
            <pattern id={stripeId} width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill={color} opacity="0.28" />
              <line x1="0" y1="0" x2="0" y2="6" stroke={color} strokeWidth="3" />
            </pattern>
          </defs>
          {[0, 0.25, 0.5, 0.75, 1].map((f, i) => {
            const v = maxVal * f;
            const y = yOf(v);
            return (
              <g key={i}>
                <line x1={padL} y1={y} x2={W - padR} y2={y} stroke={dark ? '#2D2D32' : '#ECEEF1'} />
                <text x={padL - 6} y={y + 3.5} textAnchor="end" fontSize="9.5" fill="#9CA3AF">
                  {Math.round(v)}
                </text>
              </g>
            );
          })}
          {goalValue > 0 && (
            <line
              x1={padL}
              y1={yOf(goalValue)}
              x2={W - padR}
              y2={yOf(goalValue)}
              stroke="#B88E8E"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
          )}
          {dataPoints.map((d, i) => {
            const x = padL + ((i + 0.5) / dataPoints.length) * innerW - barW / 2;
            const barH = Math.max(0, (d.value / maxVal) * innerH);
            return (
              <g key={d.date}>
                {d.value > 0 && (
                  <rect
                    x={x}
                    y={padT + innerH - barH}
                    width={barW}
                    height={barH}
                    rx="5"
                    fill={d.isCheat ? `url(#${stripeId})` : color}
                    className="transition-all duration-500"
                  />
                )}
                <text
                  x={x + barW / 2}
                  y={H - 6}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight={d.date === todayKey() ? '700' : '400'}
                  fill={d.date === todayKey() ? (dark ? '#FFF' : '#1C1C1E') : '#9CA3AF'}
                >
                  {formatShortDate(d.date)}
                </text>
              </g>
            );
          })}
        </svg>
        {emptyState}
      </div>
    );
  };

  // Water display helper
  const waterDisplay = metric ? formatNum(currentDayLog.waterMl) : formatNum(mlToOz(currentDayLog.waterMl));
  const waterGoalDisplay = metric ? formatNum(state.profile.waterGoalMl) : formatNum(mlToOz(state.profile.waterGoalMl));
  const waterUnit = metric ? 'ml' : 'oz';

  // =========================
  // RENDER
  // =========================
  return (
    <div className={`min-h-screen w-full flex justify-center ${dark ? 'bg-[#070708]' : 'bg-[#E9ECEF]'}`}>
      {/* Embedded Animations & Helpers */}
      <style>{`
        @keyframes sheetFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes sheetFadeOut { from { opacity: 1; } to { opacity: 0; } }
        @keyframes sheetSlideIn { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes sheetSlideOut { from { transform: translateY(0); } to { transform: translateY(100%); } }
        @keyframes popIn { from { opacity: 0; transform: translateY(8px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes chickBob { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
        @keyframes chickCelebrate {
          0% { transform: translateY(0) scale(1); }
          30% { transform: translateY(-16px) scale(1.06) rotate(-4deg); }
          60% { transform: translateY(-4px) scale(1.02) rotate(4deg); }
          100% { transform: translateY(0) scale(1); }
        }
        .sheet-backdrop-in { animation: sheetFadeIn 0.22s ease-out forwards; }
        .sheet-backdrop-out { animation: sheetFadeOut 0.22s ease-in forwards; }
        .sheet-panel-in { animation: sheetSlideIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .sheet-panel-out { animation: sheetSlideOut 0.22s cubic-bezier(0.4, 0, 1, 1) forwards; }
        .item-pop { animation: popIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .chick-bob { animation: chickBob 3.2s ease-in-out infinite; }
        .chick-celebrate { animation: chickCelebrate 0.6s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .stripe-green {
          background: repeating-linear-gradient(
            -55deg,
            rgba(72, 184, 78, 0.2),
            rgba(72, 184, 78, 0.2) 4px,
            rgba(72, 184, 78, 0.45) 4px,
            rgba(72, 184, 78, 0.45) 8px
          );
        }
        .stripe-dark-track {
          background: repeating-linear-gradient(
            -50deg,
            #3A3A3D,
            #3A3A3D 6px,
            #57575C 6px,
            #57575C 12px
          );
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Hidden File Inputs for Camera & Gallery */}
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFoodPhoto} />
      <input ref={galleryRef} type="file" accept="image/*" className="hidden" onChange={handleFoodPhoto} />

      {/* Mobile App Frame */}
      <div
        className={`relative w-full max-w-[430px] min-h-screen flex flex-col overflow-x-hidden transition-colors duration-200 ${bgPage}`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        {/* AI Scanning Overlay */}
        {aiScanning && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className={`mx-6 rounded-3xl px-8 py-6 text-center shadow-2xl ${dark ? 'bg-[#1C1C1F] text-white' : 'bg-white text-[#1C1C1E]'}`}>
              <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#48B84E]" />
              <p className="mt-3 text-base font-bold">
                {lang === 'id' ? 'Menganalisis foto makanan...' : 'Analyzing food photo...'}
              </p>
              <p className={`mt-1 text-xs ${mutedText}`}>{state.settings.geminiModel}</p>
            </div>
          </div>
        )}

        {/* AI Error Banner */}
        {aiError && (
          <div className="fixed top-4 left-1/2 z-[75] w-[92%] max-w-[390px] -translate-x-1/2 rounded-2xl bg-red-600 px-4 py-3 text-white shadow-xl flex items-start gap-2.5 item-pop">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs leading-relaxed">{aiError}</div>
            <button onClick={() => setAiError('')} className="p-0.5">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Toast */}
        {toast && (
          <div className="fixed top-5 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-[#1D1D1F] px-5 py-2.5 text-xs font-semibold text-white shadow-xl item-pop">
            {toast}
          </div>
        )}

        {/* ======================= */}
        {/* MAIN SCROLLABLE CONTENT */}
        {/* ======================= */}
        <main className="flex-1 px-4 pb-36 pt-3">
          {/* ---------------- HOME TAB ---------------- */}
          {activeTab === 'home' && (
            <div className="space-y-4">
              {/* Top Header */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowSettings(true)}
                  className={`flex h-11 w-11 items-center justify-center rounded-full active:scale-95 transition ${cardBg}`}
                  aria-label="Settings"
                >
                  <User className="h-5 w-5" />
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setSelectedDate(shiftDateKey(selectedDate, -1))}
                    className={`rounded-full p-1.5 ${mutedText} active:scale-90`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setSelectedDate(todayKey())}
                    className="flex items-center gap-1.5 px-1 text-[15px] font-semibold tracking-tight"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>{formatDateHeader(selectedDate, lang)}</span>
                  </button>
                  <button
                    onClick={() => setSelectedDate(shiftDateKey(selectedDate, 1))}
                    className={`rounded-full p-1.5 ${mutedText} active:scale-90`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <button
                  onClick={() => setShowStreak(true)}
                  className={`flex h-11 items-center gap-1.5 rounded-full px-3.5 font-bold active:scale-95 transition ${cardBg}`}
                >
                  <Sparkles className="h-4 w-4 fill-[#F4B400] text-[#F4B400]" />
                  <span className="text-sm tabular-nums">{stats.currentStreak}</span>
                </button>
              </div>

              {/* Hero Calorie Section */}
              <div className="flex items-center justify-between pt-2 pl-1">
                <div className="flex-1 min-w-0 pr-2">
                  <button
                    onClick={() => setHeroMode((m) => (m === 'left' ? 'eaten' : 'left'))}
                    className={`inline-flex items-center gap-1 text-sm font-medium ${mutedText} active:opacity-70`}
                  >
                    <span>{heroMode === 'left' ? t.left : t.eaten}</span>
                    <span className="text-[11px]">⇅</span>
                  </button>

                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="text-[40px] leading-none font-extrabold tracking-tight tabular-nums">
                      <AnimatedNumber value={heroMode === 'left' ? caloriesLeft : totals.calories} />
                    </span>
                    <span className="text-lg font-semibold">kcal</span>
                  </div>

                  {/* Segmented Hero Progress Bar */}
                  <button
                    onClick={() => setShowAboutGoal(true)}
                    className={`mt-3 block h-4 w-full max-w-[215px] overflow-hidden rounded-full relative ${dark ? 'bg-[#262629]' : 'bg-[#EAECEF]'
                      }`}
                  >
                    {/* Subtle striped target window */}
                    <div
                      className="stripe-green absolute top-0 bottom-0"
                      style={{ left: `${greenWidthPct}%`, width: `${stripeWidthPct}%` }}
                    />
                    {/* Live filled bar */}
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${Math.min(100, (totals.calories / barCap) * 100)}%`,
                        backgroundColor: goalStatus === 'over' ? '#F5B014' : '#48B84E'
                      }}
                    />
                  </button>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                    <button
                      onClick={() => setShowAboutGoal(true)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold active:scale-95 transition ${dark ? 'bg-[#242428]' : 'bg-white shadow-sm'
                        }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: statusMeta.color }}
                      />
                      <span>{statusMeta.text}</span>
                      <ChevronRight className="h-3 w-3 opacity-60" />
                    </button>
                    <button
                      onClick={() => setShowAboutGoal(true)}
                      className={`${mutedText} font-medium tabular-nums`}
                    >
                      {t.goalLabel}: {formatNum(effectiveGoal)}
                      {plan.mode === 'gain' ? '↑' : plan.mode === 'lose' ? '↓' : ''}
                    </button>
                  </div>
                </div>

                {/* Fluffy Chick Mascot */}
                <button
                  onClick={triggerCelebrate}
                  className="shrink-0 -mr-1 focus:outline-none"
                  aria-label="Chick Mascot"
                >
                  <ChickMascot celebrate={celebrate} mood={goalStatus} />
                </button>
              </div>

              {/* Goal Higher Banner */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-out ${showGoalBanner ? 'max-h-28 opacity-100' : 'max-h-0 opacity-0 -mt-4 pointer-events-none'
                  }`}
              >
                <div className={`flex items-center gap-3 rounded-[24px] px-4 py-3.5 ${cardBg}`}>
                  <span className="text-2xl select-none">☝️</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-extrabold tracking-wide uppercase">
                      {t.bannerHigher}
                    </p>
                    <button
                      onClick={() => setShowAboutGoal(true)}
                      className="mt-0.5 inline-flex items-center gap-0.5 text-xs font-semibold text-[#48B84E]"
                    >
                      <span>{t.learnMore}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => setState((prev) => ({ ...prev, bannerDismissedDate: selectedDate }))}
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill} active:scale-90`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Swipeable 3-Page Macro Card */}
              <div>
                <div
                  className={`overflow-hidden rounded-[26px] ${cardBg}`}
                  onTouchStart={handleCarouselTouchStart}
                  onTouchEnd={handleCarouselTouchEnd}
                >
                  <div
                    className="flex transition-transform duration-300 ease-out"
                    style={{ transform: `translateX(-${macroSlide * 100}%)` }}
                  >
                    {/* Slide 1: Protein / Carbs / Fat */}
                    <div className="w-full shrink-0 p-5">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        {[
                          { label: t.protein, cur: totals.protein, goal: plan.protein, color: '#EF7C6E' },
                          { label: t.carbs, cur: totals.carbs, goal: plan.carbs, color: '#F0A847' },
                          { label: t.fat, cur: totals.fat, goal: plan.fat, color: '#4CB963' }
                        ].map((mc) => (
                          <div key={mc.label}>
                            <p className={`text-xs font-medium ${mutedText}`}>{mc.label}</p>
                            <div
                              className={`mx-auto my-2.5 h-2 w-full overflow-hidden rounded-full ${dark ? 'bg-[#2C2C30]' : 'bg-[#ECEDF0]'
                                }`}
                            >
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{
                                  width: `${Math.min(100, mc.goal > 0 ? (mc.cur / mc.goal) * 100 : 0)}%`,
                                  backgroundColor: mc.color
                                }}
                              />
                            </div>
                            <p className="text-[13px] font-bold tabular-nums">
                              {Math.round(mc.cur)}{' '}
                              <span className={`font-normal ${mutedText}`}>/ {mc.goal} g</span>
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Slide 2: Quick Meal Slot Breakdown */}
                    <div className="w-full shrink-0 p-5">
                      <p className={`text-[11px] font-semibold uppercase tracking-wide ${mutedText} mb-3`}>
                        {lang === 'id' ? 'Ringkasan Waktu Makan' : 'Meal Breakdown'}
                      </p>
                      <div className="grid grid-cols-4 gap-2 text-center">
                        {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map((slot) => {
                          const cals = currentDayLog.meals
                            .filter((m) => (m.slot || 'Lunch') === slot)
                            .reduce((s, m) => s + (Number(m.calories) || 0), 0);
                          return (
                            <div key={slot} className={`rounded-2xl py-2 ${softPill}`}>
                              <p className={`text-[10px] ${mutedText}`}>{slot}</p>
                              <p className="mt-0.5 text-xs font-bold tabular-nums">{Math.round(cals)}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Slide 3: Health Snapshot */}
                    <div className="w-full shrink-0 p-5">
                      <p className={`text-[11px] font-semibold uppercase tracking-wide ${mutedText} mb-3`}>
                        {lang === 'id' ? 'Aktivitas & Hidrasi' : 'Activity & Hydration'}
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className={`rounded-2xl py-2 ${softPill}`}>
                          <p className={`text-[10px] ${mutedText}`}>{t.steps}</p>
                          <p className="mt-0.5 text-xs font-bold tabular-nums">{formatNum(currentDayLog.steps)}</p>
                        </div>
                        <div className={`rounded-2xl py-2 ${softPill}`}>
                          <p className={`text-[10px] ${mutedText}`}>{lang === 'id' ? 'Terbakar' : 'Burned'}</p>
                          <p className="mt-0.5 text-xs font-bold tabular-nums text-[#48B84E]">
                            +{formatNum(currentDayLog.burnedKcal)}
                          </p>
                        </div>
                        <div className={`rounded-2xl py-2 ${softPill}`}>
                          <p className={`text-[10px] ${mutedText}`}>{lang === 'id' ? 'Air' : 'Water'}</p>
                          <p className="mt-0.5 text-xs font-bold tabular-nums text-[#4E7EF2]">
                            {Math.min(100, Math.round((currentDayLog.waterMl / Math.max(1, state.profile.waterGoalMl)) * 100))}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Carousel Dots */}
                <div className="mt-2.5 flex justify-center gap-1.5">
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setMacroSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${macroSlide === idx
                          ? dark
                            ? 'w-3.5 bg-white'
                            : 'w-3.5 bg-[#1C1C1E]'
                          : dark
                            ? 'w-1.5 bg-white/25'
                            : 'w-1.5 bg-[#CBD2D9]'
                        }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Logged Food Card */}
              <div className={`rounded-[26px] p-5 ${cardBg}`}>
                <div className="flex items-center justify-between mb-3">
                  <h2 className={`text-[14px] font-semibold ${mutedText}`}>{t.loggedFood}</h2>
                  {currentDayLog.meals.length > 0 && (
                    <span className={`text-xs font-semibold ${mutedText}`}>
                      {currentDayLog.meals.length} item
                    </span>
                  )}
                </div>

                {currentDayLog.meals.length === 0 ? (
                  <div className="py-7 text-center">
                    <span className="text-[48px] block mb-2.5 select-none">🥪</span>
                    <p className="text-[15px] font-bold">{t.emptyTitle}</p>
                    <p className={`mt-1 text-xs ${mutedText}`}>{t.emptySub}</p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {currentDayLog.meals.map((meal) => (
                      <button
                        key={meal.id}
                        onClick={() => handleOpenFoodEditor(meal, false)}
                        className={`w-full text-left flex items-center gap-3 rounded-2xl p-3 transition active:scale-[0.98] item-pop ${dark ? 'bg-[#252529]' : 'bg-[#F7F8FA]'
                          }`}
                      >
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white/80 flex items-center justify-center text-2xl shadow-sm">
                          {meal.imageUrl ? (
                            <img src={meal.imageUrl} alt={meal.name} className="h-full w-full object-cover" />
                          ) : (
                            meal.emoji || '🍽️'
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-sm font-bold">{meal.name}</p>
                            <span className="text-sm font-extrabold tabular-nums shrink-0">
                              {Math.round(meal.calories)} <span className={`text-[11px] font-medium ${mutedText}`}>kcal</span>
                            </span>
                          </div>
                          {/* Per-item macros (fixes Calz's #1 user request) */}
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] font-medium tabular-nums">
                            <span className="text-[#E56B5C]">P {Math.round(meal.protein)}g</span>
                            <span className="text-[#E39A3B]">K {Math.round(meal.carbs)}g</span>
                            <span className="text-[#45A85C]">L {Math.round(meal.fat)}g</span>
                            <span className={`${mutedText} ml-auto`}>• {meal.time || ''}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Water Intake Card */}
              <div className={`rounded-[26px] p-5 ${cardBg}`}>
                <button
                  onClick={() => setShowWaterModal(true)}
                  className="flex w-full items-center justify-between"
                >
                  <span className={`text-[14px] font-semibold ${mutedText}`}>{t.waterIntake}</span>
                  <ChevronRight className={`h-4 w-4 ${mutedText}`} />
                </button>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-[32px] font-extrabold tracking-tight tabular-nums">
                    {waterDisplay}
                  </span>
                  <span className={`text-lg font-medium ${mutedText}`}>
                    / {waterGoalDisplay} {waterUnit}
                  </span>
                </div>
                <button
                  onClick={() => handleAddWater(250)}
                  className={`mt-4 w-full rounded-2xl py-3.5 text-sm font-bold transition active:scale-[0.98] ${dark
                      ? 'bg-[#222B3F] text-[#7FA6FF]'
                      : 'bg-[#EEF3FE] text-[#4E7EF2]'
                    }`}
                >
                  {t.addWater} ({metric ? '250 ml' : '8 oz'})
                </button>
              </div>
            </div>
          )}

          {/* ---------------- FASTING TAB ---------------- */}
          {activeTab === 'fasting' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pt-1">
                <h1 className="text-3xl font-extrabold tracking-tight">{t.fasting}</h1>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${softPill}`}>
                  {activeProto.id}
                </span>
              </div>

              {/* Dark Hero Timer */}
              <div className="rounded-[28px] bg-[#1D1D1F] p-6 text-white shadow-xl text-center">
                <p className="text-[11px] font-bold uppercase tracking-widest text-white/50">
                  {state.fasting.active
                    ? lang === 'id'
                      ? 'PUASA BERJALAN'
                      : 'FASTING IN PROGRESS'
                    : lang === 'id'
                      ? 'SIAP MEMULAI'
                      : 'READY TO FAST'}
                </p>

                <div className="relative mx-auto my-5 flex h-44 w-44 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" stroke="#323236" strokeWidth="9" fill="none" />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      stroke="#48B84E"
                      strokeWidth="9"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 52}
                      strokeDashoffset={2 * Math.PI * 52 * (1 - fastPct / 100)}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-extrabold tabular-nums">
                      {String(fastHours).padStart(2, '0')}:{String(fastMins).padStart(2, '0')}:{String(fastSecs).padStart(2, '0')}
                    </span>
                    <span className="mt-1 text-xs text-white/55">
                      {Math.round(fastPct)}% / {activeProto.fast}h
                    </span>
                  </div>
                </div>

                <div className="mb-4 rounded-2xl bg-white/10 py-2 px-3 text-xs text-white/80">
                  {fastHours < 4
                    ? lang === 'id' ? '⏳ Tahap Gula Darah Stabil' : '⏳ Blood Sugar Drop'
                    : fastHours < 12
                      ? lang === 'id' ? '🔥 Persiapan Pembakaran Lemak' : '🔥 Entering Fat Burning'
                      : lang === 'id' ? '⚡ Pembakaran Lemak Aktif' : '⚡ Active Fat Burning'}
                </div>

                <button
                  onClick={handleToggleFasting}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold transition active:scale-95 ${state.fasting.active ? 'bg-[#EF4444] text-white' : 'bg-white text-[#1D1D1F]'
                    }`}
                >
                  {state.fasting.active ? <Square className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                  <span>
                    {state.fasting.active
                      ? lang === 'id' ? 'Akhiri Puasa' : 'End Fast'
                      : lang === 'id' ? 'Mulai Puasa' : 'Start Fast'}
                  </span>
                </button>
              </div>

              {/* Protocol Picker */}
              <div className={`rounded-[26px] p-5 ${cardBg}`}>
                <p className={`mb-3 text-xs font-bold uppercase tracking-wider ${mutedText}`}>
                  {lang === 'id' ? 'Pilih Jadwal Puasa' : 'Fasting Protocol'}
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {FASTING_PROTOCOLS.map((pr) => {
                    const active = pr.id === state.fasting.protocolId;
                    return (
                      <button
                        key={pr.id}
                        disabled={state.fasting.active}
                        onClick={() =>
                          setState((prev) => ({
                            ...prev,
                            fasting: { ...prev.fasting, protocolId: pr.id }
                          }))
                        }
                        className={`rounded-2xl py-2.5 text-center transition ${active
                            ? 'bg-[#1D1D1F] text-white font-bold'
                            : `${softPill} ${mutedText}`
                          } ${state.fasting.active ? 'opacity-60' : 'active:scale-95'}`}
                      >
                        <span className="block text-xs">{pr.id}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* History */}
              <div className={`rounded-[26px] p-5 ${cardBg}`}>
                <p className="text-sm font-bold mb-3">{t.history}</p>
                {state.fasting.history.length === 0 ? (
                  <p className={`text-xs ${mutedText} py-4 text-center`}>
                    {lang === 'id' ? 'Belum ada riwayat puasa.' : 'No fasting sessions yet.'}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {state.fasting.history.map((h) => (
                      <div key={h.id} className={`flex items-center justify-between rounded-2xl px-4 py-3 ${softPill}`}>
                        <div className="flex items-center gap-2.5">
                          <Timer className="h-4 w-4 text-[#48B84E]" />
                          <span className="text-sm font-bold">{h.protocolId}</span>
                        </div>
                        <span className="text-xs font-semibold tabular-nums">
                          {h.hours}h • <span className={mutedText}>{h.endedAt}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ---------------- WEIGHT TAB ---------------- */}
          {activeTab === 'weight' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pt-1">
                <h1 className="text-3xl font-extrabold tracking-tight">{t.weight}</h1>
                <button
                  onClick={() => {
                    setGoalDraft({ ...state.profile });
                    setShowWeightGoalModal(true);
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${cardBg} active:scale-95`}
                >
                  <MoreHorizontal className="h-5 w-5" />
                </button>
              </div>

              {/* Dark Hero Weight Card */}
              <div className="rounded-[28px] bg-[#1D1D1F] p-5 text-white shadow-xl">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-white/50">
                      {weightDelta >= 0 ? t.youveGained : t.youveLost}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-[#7B82F6] tabular-nums">
                      {metric ? Math.abs(weightDelta) : Math.abs(kgToLb(weightDelta))}{' '}
                      <span className="text-lg font-semibold">{metric ? 'kg' : 'lb'}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-bold tracking-wider text-white/50">
                      {t.currentWeight}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold tabular-nums">
                      {metric ? curW : kgToLb(curW)}{' '}
                      <span className="text-lg font-semibold text-white/70">{metric ? 'kg' : 'lb'}</span>
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[11px] font-bold tracking-wider text-white/50">
                  {progressPct}% {t.goalReached}
                </p>

                <div className="stripe-dark-track mt-2 h-9 w-full overflow-hidden rounded-xl p-1">
                  <div
                    className="h-full rounded-lg bg-[#7B82F6] transition-all duration-700"
                    style={{ width: `${Math.max(progressPct, 0)}%` }}
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-white/55 tabular-nums">
                  <span>{calcWeightDisplay(startW, metric)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span>{calcWeightDisplay(tarW, metric)}</span>
                </div>
              </div>

              {/* Weight Progress Chart */}
              <div>
                <h2 className="text-lg font-bold mb-2.5">
                  {t.weightProgress} <span className={mutedText}>({metric ? 'kg' : 'lb'})</span>
                </h2>
                <div className={`flex rounded-2xl p-1 ${softPill} mb-3`}>
                  {['days', 'months'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setWeightChartMode(m)}
                      className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${weightChartMode === m
                          ? dark
                            ? 'bg-[#1C1C1F] text-white shadow-sm'
                            : 'bg-white text-[#1C1C1E] shadow-sm'
                          : mutedText
                        }`}
                    >
                      {m === 'days' ? t.days : t.months}
                    </button>
                  ))}
                </div>

                <div className={`rounded-[26px] p-4 ${cardBg}`}>
                  {renderWeightChart()}
                  <div className="mt-3 flex items-center justify-center gap-6 text-xs font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#7B82F6]" />
                      {t.yourWeight}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-4 border-t-2 border-dashed border-[#C87575]" />
                      {t.weightGoal}
                    </span>
                  </div>
                </div>
              </div>

              {/* History List */}
              <div>
                <h2 className="text-lg font-bold mb-2">{t.history}</h2>
                <div className={`rounded-[26px] overflow-hidden ${cardBg}`}>
                  <div className={`grid grid-cols-3 px-4 py-2.5 text-[11px] font-semibold ${mutedText} border-b ${dark ? 'border-white/5' : 'border-[#F0F2F5]'}`}>
                    <span>{t.weight}</span>
                    <span className="text-center">{lang === 'id' ? 'Selisih' : 'Change'}</span>
                    <span className="text-right">{lang === 'id' ? 'Tanggal' : 'Date'}</span>
                  </div>
                  {[...state.weightHistory].reverse().map((item, idx, arr) => {
                    const prev = arr[idx + 1];
                    const delta = prev ? Math.round((item.weight - prev.weight) * 10) / 10 : 0;
                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between px-4 py-3.5 text-sm ${idx < arr.length - 1 ? (dark ? 'border-b border-white/5' : 'border-b border-[#F2F4F7]') : ''
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${softPill} text-base`}>
                            🧍
                          </div>
                          <span className="font-bold tabular-nums">
                            {calcWeightDisplay(item.weight, metric)}
                          </span>
                        </div>
                        <span className={`text-xs font-semibold tabular-nums ${delta > 0 ? 'text-[#7B82F6]' : delta < 0 ? 'text-[#48B84E]' : mutedText}`}>
                          {prev ? `${delta > 0 ? '+' : ''}${metric ? delta : kgToLb(delta)}` : '—'}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs ${mutedText}`}>{formatDateHeader(item.date, lang).replace(/^(Today|Yesterday|Hari ini|Kemarin), /, '')}</span>
                          {state.weightHistory.length > 1 && (
                            <button
                              onClick={() =>
                                setState((p) => {
                                  const next = p.weightHistory.filter((w) => w.id !== item.id);
                                  return {
                                    ...p,
                                    weightHistory: next,
                                    profile: {
                                      ...p.profile,
                                      currentWeight: next[next.length - 1]?.weight || p.profile.currentWeight
                                    }
                                  };
                                })
                              }
                              className="text-red-400 p-1"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ---------------- WELLNESS TAB ---------------- */}
          {activeTab === 'wellness' && (
            <div className="space-y-5">
              <h1 className="text-3xl font-extrabold tracking-tight pt-1">{t.wellness}</h1>

              {/* Pastel Articles Carousel */}
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
                {WELLNESS_ARTICLES.map((art) => (
                  <button
                    key={art.id}
                    onClick={() => setSelectedArticle(art)}
                    className="w-[122px] shrink-0 rounded-[24px] p-3 text-left flex flex-col justify-between h-[156px] active:scale-95 transition text-[#1C1C1E]"
                    style={{ backgroundColor: art.bg }}
                  >
                    <div className="text-[44px] text-center leading-none pt-1 select-none">{art.emoji}</div>
                    <p className="text-[11.5px] font-bold leading-snug line-clamp-3">
                      {lang === 'id' ? art.titleId : art.titleEn}
                    </p>
                  </button>
                ))}
              </div>

              {/* Today's Health */}
              <div>
                <h2 className="text-xl font-bold mb-3">{t.todaysHealth}</h2>

                {/* Water Card */}
                <div className={`flex items-center justify-between rounded-[26px] p-4 mb-3 ${cardBg}`}>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF2FE]">
                      <Droplets className="h-6 w-6 text-[#4E7EF2] fill-[#4E7EF2]" />
                    </div>
                    <div>
                      <p className={`text-[11px] font-bold uppercase tracking-wider ${mutedText}`}>
                        {t.waterIntake}
                      </p>
                      <p className="text-xl font-extrabold tabular-nums">
                        {waterDisplay}{' '}
                        <span className={`text-sm font-medium ${mutedText}`}>
                          / {waterGoalDisplay} {waterUnit}
                        </span>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddWater(250)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${softPill} active:scale-90 transition`}
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>

                {/* 2-Column Steps & Activity */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Steps / Mini Stepper Card */}
                  <button
                    onClick={() => setShowStepsModal(true)}
                    className={`rounded-[26px] p-4 text-left flex flex-col justify-between min-h-[168px] active:scale-[0.98] transition ${cardBg}`}
                  >
                    <div className="flex items-start justify-between">
                      <span className={`text-[11px] font-bold tracking-wider ${mutedText}`}>
                        {t.steps}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F6E8]">
                        <Footprints className="h-5 w-5 text-[#48B84E]" />
                      </div>
                    </div>
                    <div>
                      <p className="text-3xl font-extrabold tabular-nums">
                        <AnimatedNumber value={currentDayLog.steps} />
                      </p>
                      <p className={`mt-0.5 text-xs ${mutedText}`}>
                        {t.goalLabel}: {formatNum(state.profile.stepGoal)}
                      </p>
                    </div>
                  </button>

                  {/* Activity Burned Card */}
                  <div className={`rounded-[26px] p-4 flex flex-col justify-between min-h-[168px] ${cardBg}`}>
                    <div className="flex items-start justify-between">
                      <span className={`text-[11px] font-bold tracking-wider ${mutedText}`}>
                        {t.activity}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F6E8]">
                        <Activity className="h-5 w-5 text-[#48B84E]" />
                      </div>
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-3xl font-extrabold tabular-nums">
                          <AnimatedNumber value={currentDayLog.burnedKcal} />
                        </p>
                        <p className={`mt-0.5 text-xs ${mutedText}`}>{t.caloriesBurned}</p>
                      </div>
                      <button
                        onClick={() => setShowActivityModal(true)}
                        className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill} active:scale-90 transition`}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* FLOATING PRIMARY ACTION BUTTON */}
        {(activeTab === 'home' || activeTab === 'weight') && (
          <div className="fixed bottom-[94px] left-1/2 z-30 -translate-x-1/2">
            <button
              onClick={() => {
                if (activeTab === 'home') setShowAddMenu(true);
                else {
                  setWeightInput(String(metric ? curW : kgToLb(curW)));
                  setShowWeightModal(true);
                }
              }}
              className="rounded-full bg-[#1D1D1F] px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(0,0,0,0.28)] active:scale-95 transition"
            >
              {activeTab === 'home' ? t.addMeal : t.logWeight}
            </button>
          </div>
        )}

        {/* FLOATING BOTTOM PILL NAVIGATION */}
        <nav
          className="fixed bottom-4 left-1/2 z-30 w-[92%] max-w-[392px] -translate-x-1/2"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div
            className={`relative grid grid-cols-4 items-center rounded-full p-1.5 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] ${dark ? 'bg-[#1D1D20]/90 border border-white/10' : 'bg-white/95 border border-black/[0.04]'
              }`}
          >
            {/* Sliding Active Pill */}
            <div
              className={`absolute top-1.5 bottom-1.5 rounded-full transition-transform duration-300 ease-out ${dark ? 'bg-[#2E2E33]' : 'bg-[#F0F1F4]'
                }`}
              style={{
                width: 'calc(25% - 3px)',
                left: '6px',
                transform: `translateX(${tabIdx * 100}%)`
              }}
            />
            {tabs.map((tb) => {
              const Icon = tb.icon;
              const isAct = activeTab === tb.id;
              return (
                <button
                  key={tb.id}
                  onClick={() => setActiveTab(tb.id)}
                  className="relative z-10 flex flex-col items-center justify-center py-2 transition-colors"
                >
                  <Icon
                    className={`h-5 w-5 transition-transform duration-200 ${isAct ? (dark ? 'text-white scale-105' : 'text-[#1C1C1E] scale-105') : 'text-[#AEAEB2]'
                      }`}
                    strokeWidth={isAct ? 2.4 : 2}
                  />
                  <span
                    className={`mt-0.5 text-[10px] font-semibold ${isAct ? (dark ? 'text-white' : 'text-[#1C1C1E]') : 'text-[#AEAEB2]'
                      }`}
                  >
                    {tb.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* ======================= */}
        {/* SHEETS & MODALS         */}
        {/* ======================= */}

        {/* 1. ADD MEAL ACTION SHEET */}
        <AnimatedSheet open={showAddMenu} onClose={() => setShowAddMenu(false)} dark={dark}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-extrabold">{t.addMeal}</h3>
              <button onClick={() => setShowAddMenu(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => cameraRef.current?.click()}
                className="flex flex-col items-center gap-2 rounded-3xl bg-[#1D1D1F] p-5 text-white active:scale-95 transition"
              >
                <Camera className="h-7 w-7 text-[#48B84E]" />
                <span className="text-sm font-bold">{lang === 'id' ? 'Scan Foto AI' : 'AI Camera Scan'}</span>
                <span className="text-[10px] text-white/60">Gemini Vision</span>
              </button>
              <button
                onClick={() => galleryRef.current?.click()}
                className={`flex flex-col items-center gap-2 rounded-3xl p-5 active:scale-95 transition ${softPill}`}
              >
                <ImageIcon className="h-7 w-7 text-[#4E7EF2]" />
                <span className="text-sm font-bold">{lang === 'id' ? 'Upload Galeri' : 'Upload Photo'}</span>
                <span className={`text-[10px] ${mutedText}`}>{lang === 'id' ? 'Dari album HP' : 'From gallery'}</span>
              </button>
              <button
                onClick={() => {
                  setShowAddMenu(false);
                  setShowPresetModal(true);
                }}
                className={`flex flex-col items-center gap-2 rounded-3xl p-5 active:scale-95 transition ${softPill}`}
              >
                <Bookmark className="h-7 w-7 text-[#F0A847]" />
                <span className="text-sm font-bold">{lang === 'id' ? 'Preset Cepat' : 'Quick Presets'}</span>
                <span className={`text-[10px] ${mutedText}`}>{state.presets.length} item</span>
              </button>
              <button
                onClick={() => {
                  setShowAddMenu(false);
                  setShowManualModal(true);
                }}
                className={`flex flex-col items-center gap-2 rounded-3xl p-5 active:scale-95 transition ${softPill}`}
              >
                <Edit3 className="h-7 w-7 text-[#EF7C6E]" />
                <span className="text-sm font-bold">{lang === 'id' ? 'Input Manual' : 'Manual Entry'}</span>
                <span className={`text-[10px] ${mutedText}`}>{lang === 'id' ? 'Custom makro' : 'Custom macros'}</span>
              </button>
            </div>
          </div>
        </AnimatedSheet>

        {/* 2. ABOUT CALORIE GOAL SHEET (Exact reference match) */}
        <AnimatedSheet open={showAboutGoal} onClose={() => setShowAboutGoal(false)} dark={dark}>
          <div className="p-6 max-h-[88vh] overflow-y-auto no-scrollbar">
            <div className="flex justify-end">
              <button
                onClick={() => setShowAboutGoal(false)}
                className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h2 className="text-2xl font-extrabold -mt-3">{t.aboutGoalTitle}</h2>
            <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
              {lang === 'id'
                ? `Target kalori hari ini untuk ${modeLabel.toLowerCase()} adalah ${formatComma(minGoal)} – ${formatComma(maxGoal)} kcal. Berada di rentang ini membantumu tetap konsisten dengan target berat badanmu.`
                : `Today's calorie target for ${modeLabel.toLowerCase()} is ${formatComma(minGoal)} – ${formatComma(maxGoal)} kcal. Staying within this range keeps you on track with your plan.`}
            </p>

            {/* Segmented Bar + Tooltip */}
            <div className="mt-7 mb-2 relative pt-7">
              {/* Floating Tooltip Badge */}
              <div
                className="absolute top-0 -translate-x-1/2 rounded-lg border border-[#48B84E] px-2.5 py-0.5 text-[11px] font-bold text-[#48B84E] whitespace-nowrap"
                style={{
                  left: `${Math.min(82, Math.max(20, greenWidthPct + stripeWidthPct / 2))}%`,
                  backgroundColor: dark ? '#161618' : '#FFFFFF'
                }}
              >
                {modeLabel}
              </div>

              <div className="relative flex h-6 w-full overflow-hidden rounded-full">
                <div className="h-full bg-[#48B84E]" style={{ width: `${greenWidthPct}%` }} />
                <div className="stripe-green h-full" style={{ width: `${stripeWidthPct}%` }} />
                <div className="h-full bg-[#F5B014]" style={{ width: `${amberWidthPct}%` }} />
                {/* Live Eaten Pin */}
                <div
                  className="absolute top-0 bottom-0 w-1 rounded-full bg-[#1C1C1E] ring-2 ring-white transition-all duration-500"
                  style={{ left: `${eatenMarkerPct}%` }}
                  title={`${Math.round(totals.calories)} kcal`}
                />
              </div>

              <div className="mt-2 flex items-center text-xs font-medium relative h-5">
                <span className={`absolute left-0 ${mutedText}`}>0</span>
                <span
                  className="absolute font-extrabold text-sm -translate-x-1/2 tabular-nums"
                  style={{ left: `${greenWidthPct}%` }}
                >
                  {formatComma(minGoal)}
                </span>
                <span
                  className={`absolute text-xs -translate-x-1/2 tabular-nums ${mutedText}`}
                  style={{ left: `${Math.min(94, greenWidthPct + stripeWidthPct)}%` }}
                >
                  {formatComma(maxGoal)}
                </span>
              </div>
            </div>

            {/* 3 Explanations */}
            <div className="mt-5 space-y-4 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#48B84E]" />
                <p>
                  <strong className="text-[13px]">{t.belowTarget}</strong> —{' '}
                  <span className={mutedText}>
                    {lang === 'id'
                      ? 'Asupan terlalu rendah bisa membuat tubuh cepat lemas dan menghambat target.'
                      : 'An excessive calorie deficit can leave you low on energy and make it harder to stick to your plan.'}
                  </span>
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#48B84E]" />
                <p>
                  <strong className="text-[13px]">{t.onTarget}</strong> —{' '}
                  <span className={mutedText}>
                    {lang === 'id'
                      ? `Asupan berada di zona ideal untuk mendukung ${modeLabel.toLowerCase()} secara stabil.`
                      : `Your intake sits in the planned zone to support steady ${modeLabel.toLowerCase()}.`}
                  </span>
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#F5B014]" />
                <p>
                  <strong className="text-[13px]">{t.overTarget}</strong> —{' '}
                  <span className={mutedText}>
                    {lang === 'id'
                      ? 'Surplus lebih besar dari rencana dapat menambah penumpukan lemak.'
                      : 'A larger-than-planned surplus may slow progress or increase fat gain.'}
                  </span>
                </p>
              </div>
            </div>

            {/* Breakdown */}
            <div className={`mt-6 pt-5 border-t ${dark ? 'border-white/10' : 'border-[#ECEEF1]'}`}>
              <h3 className="text-base font-extrabold mb-3.5">{t.howCalculated}</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span>{t.baseGoal}</span>
                  <span className="font-semibold tabular-nums">{formatComma(plan.baseCalories)} kcal</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F6E8]">
                      <Flame className="h-3.5 w-3.5 text-[#48B84E]" />
                    </span>
                    {t.burnedCalories}
                  </span>
                  <span className="font-semibold tabular-nums">
                    + {formatComma(addedBurned)} kcal
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F6E8]">
                      <Utensils className="h-3.5 w-3.5 text-[#48B84E]" />
                    </span>
                    {t.plannedCheat}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[0, 250, 500].map((v) => (
                      <button
                        key={v}
                        onClick={() => updateDayLog(selectedDate, (c) => ({ ...c, cheatMealKcal: v }))}
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold transition ${currentDayLog.cheatMealKcal === v
                            ? 'bg-[#48B84E] text-white'
                            : softPill
                          }`}
                      >
                        +{v}
                      </button>
                    ))}
                  </div>
                </div>
                <div className={`flex items-center justify-between pt-3 mt-2 border-t font-extrabold ${dark ? 'border-white/10' : 'border-[#ECEEF1]'}`}>
                  <span>{t.todayGoal}</span>
                  <span className="tabular-nums">{formatComma(effectiveGoal)} kcal</span>
                </div>
              </div>
              <p className={`mt-3 text-[11px] ${mutedText}`}>
                Mifflin-St Jeor • {calcWeightDisplay(curW, metric)} → {calcWeightDisplay(tarW, metric)} ({state.profile.weeklyPace} kg/{lang === 'id' ? 'minggu' : 'wk'})
              </p>
            </div>
          </div>
        </AnimatedSheet>

        {/* 3. FOOD DETAIL / AI SCAN RESULT SHEET */}
        <AnimatedSheet open={!!foodDetail} onClose={() => setFoodDetail(null)} dark={dark} fullScreen>
          {foodDetail && (() => {
            const sum = sumIngredients(foodDetail.meal.ingredients);
            const hScore = foodDetail.meal.healthiness || 6;
            const applyScale = (factor) => {
              const scaled = foodDetail.baseIngredients.map((ig) => ({
                ...ig,
                amount: Math.round(ig.amount * factor),
                calories: Math.round(ig.calories * factor),
                carbs: Math.round(ig.carbs * factor * 10) / 10,
                protein: Math.round(ig.protein * factor * 10) / 10,
                fat: Math.round(ig.fat * factor * 10) / 10
              }));
              setFoodDetail((prev) => ({
                ...prev,
                scale: factor,
                meal: { ...prev.meal, ingredients: scaled }
              }));
            };
            return (
              <div className="flex h-full flex-col">
                {/* Top Photo Banner */}
                <div className="relative h-64 w-full shrink-0 bg-[#2C2C30] overflow-hidden">
                  {foodDetail.meal.imageUrl ? (
                    <img src={foodDetail.meal.imageUrl} alt={foodDetail.meal.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#3A3A3D] to-[#1D1D1F] flex items-center justify-center text-7xl">
                      {foodDetail.meal.emoji || '🍽️'}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <button
                      onClick={() => setFoodDetail(null)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md"
                    >
                      <X className="h-5 w-5" />
                    </button>
                    <div className="rounded-full bg-black/40 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      {formatDateHeader(selectedDate, lang)}, {foodDetail.meal.time}
                    </div>
                    {!foodDetail.isNew ? (
                      <button
                        onClick={() => handleDeleteMeal(foodDetail.meal.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/80 text-white backdrop-blur-md"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : (
                      <div className="w-10" />
                    )}
                  </div>

                  <div className="absolute bottom-6 left-4 right-4 text-center text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold backdrop-blur-md mb-2">
                      <span>❤️</span> {t.healthiness}: {hScore} / 10
                    </span>
                    <input
                      value={foodDetail.meal.name}
                      onChange={(e) =>
                        setFoodDetail((p) => ({ ...p, meal: { ...p.meal, name: e.target.value } }))
                      }
                      className="w-full bg-transparent text-center text-2xl font-extrabold focus:outline-none"
                    />
                  </div>
                </div>

                {/* White Sheet Body */}
                <div
                  className={`flex-1 -mt-5 rounded-t-[28px] overflow-y-auto px-5 pt-5 pb-28 ${dark ? 'bg-[#161618]' : 'bg-white'
                    }`}
                >
                  <p className={`text-sm font-bold mb-3 ${mutedText}`}>{t.caloriesMacros}</p>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className={`rounded-2xl p-4 text-center border ${dark ? 'border-white/5 bg-[#1E1E22]' : 'border-[#ECEEF1] bg-[#FAFAFB]'}`}>
                      <p className={`text-[11px] font-bold uppercase ${mutedText}`}>{t.amount}</p>
                      <p className="mt-1 text-2xl font-extrabold tabular-nums">{Math.round(sum.amount)} g</p>
                    </div>
                    <div className={`rounded-2xl p-4 text-center border ${dark ? 'border-white/5 bg-[#1E1E22]' : 'border-[#ECEEF1] bg-[#FAFAFB]'}`}>
                      <p className={`text-[11px] font-bold uppercase ${mutedText}`}>{t.calories}</p>
                      <p className="mt-1 text-2xl font-extrabold tabular-nums">{Math.round(sum.calories)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 mb-4">
                    <div className={`rounded-2xl py-3 px-2 text-center border ${dark ? 'border-white/5 bg-[#1E1E22]' : 'border-[#ECEEF1] bg-[#FAFAFB]'}`}>
                      <p className={`text-[10px] font-bold ${mutedText}`}>{t.carbs.toUpperCase()}</p>
                      <p className="mt-1 text-base font-extrabold tabular-nums">🌾 {Math.round(sum.carbs)}g</p>
                    </div>
                    <div className={`rounded-2xl py-3 px-2 text-center border ${dark ? 'border-white/5 bg-[#1E1E22]' : 'border-[#ECEEF1] bg-[#FAFAFB]'}`}>
                      <p className={`text-[10px] font-bold ${mutedText}`}>{t.protein.toUpperCase()}</p>
                      <p className="mt-1 text-base font-extrabold tabular-nums">🥩 {Math.round(sum.protein)}g</p>
                    </div>
                    <div className={`rounded-2xl py-3 px-2 text-center border ${dark ? 'border-white/5 bg-[#1E1E22]' : 'border-[#ECEEF1] bg-[#FAFAFB]'}`}>
                      <p className={`text-[10px] font-bold ${mutedText}`}>{t.fat.toUpperCase()}</p>
                      <p className="mt-1 text-base font-extrabold tabular-nums">💧 {Math.round(sum.fat)}g</p>
                    </div>
                  </div>

                  {/* Portion Multiplier */}
                  <div className="flex gap-2 mb-5">
                    {[0.5, 1, 1.5, 2].map((sc) => (
                      <button
                        key={sc}
                        onClick={() => applyScale(sc)}
                        className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${foodDetail.scale === sc ? 'bg-[#1D1D1F] text-white' : softPill
                          }`}
                      >
                        {sc}x
                      </button>
                    ))}
                  </div>

                  {/* Ingredients */}
                  <p className={`text-sm font-bold mb-3 ${mutedText}`}>{t.ingredients}</p>
                  <div className="space-y-2.5">
                    {foodDetail.meal.ingredients.map((ig) => (
                      <div key={ig.id} className={`flex items-center justify-between rounded-2xl px-4 py-3 ${softPill}`}>
                        <div>
                          <p className="text-sm font-bold">{ig.name}</p>
                          <p className={`text-xs ${mutedText} tabular-nums`}>
                            {Math.round(ig.amount)}g • {Math.round(ig.calories)} kcal • 🌾{Math.round(ig.carbs)} 🥩{Math.round(ig.protein)} 💧{Math.round(ig.fat)}
                          </p>
                        </div>
                        {foodDetail.meal.ingredients.length > 1 && (
                          <button
                            onClick={() =>
                              setFoodDetail((prev) => ({
                                ...prev,
                                meal: {
                                  ...prev.meal,
                                  ingredients: prev.meal.ingredients.filter((x) => x.id !== ig.id)
                                }
                              }))
                            }
                            className={`flex h-8 w-8 items-center justify-center rounded-full ${dark ? 'bg-white/10' : 'bg-white'}`}
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sticky Bottom Buttons */}
                <div className={`fixed bottom-0 left-1/2 w-full max-w-[430px] -translate-x-1/2 px-5 py-4 flex items-center gap-3 ${dark ? 'bg-[#161618]/95' : 'bg-white/95'} backdrop-blur-md`}>
                  <button
                    onClick={handleSaveFoodDetail}
                    className="flex-1 rounded-full bg-[#1D1D1F] py-4 text-sm font-bold text-white shadow-lg active:scale-95 transition"
                  >
                    {foodDetail.isNew ? t.logFood : t.saveChanges}
                  </button>
                  <button
                    onClick={() => handleBookmarkPreset(foodDetail.meal)}
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${softPill} active:scale-95 transition`}
                    title="Simpan ke preset cepat"
                  >
                    <Bookmark className="h-5 w-5" />
                  </button>
                </div>
              </div>
            );
          })()}
        </AnimatedSheet>

        {/* 4. QUICK PRESETS MODAL */}
        <AnimatedSheet open={showPresetModal} onClose={() => setShowPresetModal(false)} dark={dark}>
          <div className="p-6 max-h-[82vh] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">{lang === 'id' ? 'Preset Cepat' : 'Quick Presets'}</h3>
              <button onClick={() => setShowPresetModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className={`flex items-center gap-2 rounded-2xl px-3.5 py-2.5 mb-3 ${softPill}`}>
              <Search className={`h-4 w-4 ${mutedText}`} />
              <input
                value={searchPreset}
                onChange={(e) => setSearchPreset(e.target.value)}
                placeholder={lang === 'id' ? 'Cari makanan...' : 'Search presets...'}
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>
            <div className="space-y-2.5 overflow-y-auto no-scrollbar">
              {state.presets
                .filter((p) => p.name.toLowerCase().includes(searchPreset.toLowerCase()))
                .map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setShowPresetModal(false);
                      handleOpenFoodEditor(p, true);
                    }}
                    className={`w-full flex items-center justify-between rounded-2xl p-3.5 text-left active:scale-[0.98] transition ${softPill}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{p.emoji || '🍽️'}</span>
                      <div>
                        <p className="text-sm font-bold">{p.name}</p>
                        <p className={`text-[11px] ${mutedText}`}>
                          {p.amount}g • P {Math.round(p.protein)} • K {Math.round(p.carbs)} • L {Math.round(p.fat)}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-extrabold tabular-nums">{p.calories} kcal</span>
                  </button>
                ))}
            </div>
          </div>
        </AnimatedSheet>

        {/* 5. MANUAL MEAL ENTRY */}
        <AnimatedSheet open={showManualModal} onClose={() => setShowManualModal(false)} dark={dark}>
          <div className="p-6 max-h-[85vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">{lang === 'id' ? 'Input Makanan Manual' : 'Manual Entry'}</h3>
              <button onClick={() => setShowManualModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Nama Makanan' : 'Meal Name'}</label>
                <input
                  value={manualForm.name}
                  onChange={(e) => setManualForm({ ...manualForm, name: e.target.value })}
                  placeholder="Nasi Ayam Bakar"
                  className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-medium focus:outline-none ${softPill}`}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs font-semibold ${mutedText}`}>{t.calories} (kcal)</label>
                  <input
                    type="number"
                    value={manualForm.calories}
                    onChange={(e) => setManualForm({ ...manualForm, calories: e.target.value })}
                    className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
                <div>
                  <label className={`text-xs font-semibold ${mutedText}`}>{t.amount} (g)</label>
                  <input
                    type="number"
                    value={manualForm.amount}
                    onChange={(e) => setManualForm({ ...manualForm, amount: e.target.value })}
                    className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { key: 'protein', label: 'Protein (g)' },
                  { key: 'carbs', label: 'Karbo (g)' },
                  { key: 'fat', label: 'Lemak (g)' }
                ].map((f) => (
                  <div key={f.key}>
                    <label className={`text-[11px] font-semibold ${mutedText}`}>{f.label}</label>
                    <input
                      type="number"
                      value={manualForm[f.key]}
                      onChange={(e) => setManualForm({ ...manualForm, [f.key]: e.target.value })}
                      className={`mt-1 w-full rounded-2xl px-3 py-2.5 text-sm font-bold focus:outline-none ${softPill}`}
                    />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Waktu Makan' : 'Meal Slot'}</label>
                  <select
                    value={manualForm.slot}
                    onChange={(e) => setManualForm({ ...manualForm, slot: e.target.value })}
                    className={`mt-1 w-full rounded-2xl px-3 py-3 text-sm font-semibold focus:outline-none ${softPill}`}
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                    <option value="Snack">Snack</option>
                  </select>
                </div>
                <div>
                  <label className={`text-xs font-semibold ${mutedText}`}>{t.healthiness} (1–10)</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={manualForm.healthiness}
                    onChange={(e) => setManualForm({ ...manualForm, healthiness: e.target.value })}
                    className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
              </div>
              <button
                onClick={handleSaveManualMeal}
                className="mt-2 w-full rounded-full bg-[#1D1D1F] py-3.5 text-sm font-bold text-white active:scale-95 transition"
              >
                {t.logFood}
              </button>
            </div>
          </div>
        </AnimatedSheet>

        {/* 6. WATER MODAL */}
        <AnimatedSheet open={showWaterModal} onClose={() => setShowWaterModal(false)} dark={dark}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">{t.waterIntake}</h3>
              <button onClick={() => setShowWaterModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-center text-3xl font-extrabold tabular-nums mb-4">
              {waterDisplay} <span className={`text-base font-medium ${mutedText}`}>/ {waterGoalDisplay} {waterUnit}</span>
            </p>
            <div className="grid grid-cols-3 gap-2.5 mb-4">
              {[250, 500, -250].map((val) => (
                <button
                  key={val}
                  onClick={() => handleAddWater(val)}
                  className={`rounded-2xl py-3 text-sm font-bold active:scale-95 transition ${val > 0 ? 'bg-[#EEF3FE] text-[#4E7EF2]' : softPill
                    }`}
                >
                  {val > 0 ? `+${val}` : val} ml
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                value={waterCustom}
                onChange={(e) => setWaterCustom(e.target.value)}
                className={`flex-1 rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                placeholder="ml"
              />
              <button
                onClick={() => {
                  const v = parseInt(waterCustom, 10) || 0;
                  if (v > 0) handleAddWater(v);
                }}
                className="rounded-2xl bg-[#1D1D1F] px-6 text-sm font-bold text-white"
              >
                {lang === 'id' ? 'Tambah' : 'Add'}
              </button>
            </div>
          </div>
        </AnimatedSheet>

        {/* 7. WEIGHT LOG MODAL */}
        <AnimatedSheet open={showWeightModal} onClose={() => setShowWeightModal(false)} dark={dark}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">{t.logWeight}</h3>
              <button onClick={() => setShowWeightModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="number"
              step="0.1"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              className={`w-full rounded-2xl px-5 py-4 text-center text-3xl font-extrabold focus:outline-none mb-4 ${softPill}`}
            />
            <button
              onClick={handleLogWeight}
              className="w-full rounded-full bg-[#1D1D1F] py-3.5 text-sm font-bold text-white active:scale-95 transition"
            >
              {t.saveChanges} ({metric ? 'kg' : 'lb'})
            </button>
          </div>
        </AnimatedSheet>

        {/* 8. WEIGHT & PROFILE GOAL MODAL */}
        <AnimatedSheet open={showWeightGoalModal} onClose={() => setShowWeightGoalModal(false)} dark={dark}>
          <div className="p-6 max-h-[88vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">{t.weightGoal}</h3>
              <button onClick={() => setShowWeightGoalModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Berat Saat Ini (kg)' : 'Current (kg)'}</label>
                  <input
                    type="number"
                    step="0.1"
                    value={goalDraft.currentWeight}
                    onChange={(e) => setGoalDraft({ ...goalDraft, currentWeight: parseFloat(e.target.value) || 0 })}
                    className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
                <div>
                  <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Target Berat (kg)' : 'Target (kg)'}</label>
                  <input
                    type="number"
                    step="0.1"
                    value={goalDraft.targetWeight}
                    onChange={(e) => setGoalDraft({ ...goalDraft, targetWeight: parseFloat(e.target.value) || 0 })}
                    className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className={`text-[11px] font-semibold ${mutedText}`}>{lang === 'id' ? 'Tinggi (cm)' : 'Height'}</label>
                  <input
                    type="number"
                    value={goalDraft.heightCm}
                    onChange={(e) => setGoalDraft({ ...goalDraft, heightCm: parseInt(e.target.value, 10) || 170 })}
                    className={`mt-1 w-full rounded-2xl px-3 py-2.5 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
                <div>
                  <label className={`text-[11px] font-semibold ${mutedText}`}>{lang === 'id' ? 'Usia' : 'Age'}</label>
                  <input
                    type="number"
                    value={goalDraft.age}
                    onChange={(e) => setGoalDraft({ ...goalDraft, age: parseInt(e.target.value, 10) || 20 })}
                    className={`mt-1 w-full rounded-2xl px-3 py-2.5 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
                <div>
                  <label className={`text-[11px] font-semibold ${mutedText}`}>{lang === 'id' ? 'Gender' : 'Sex'}</label>
                  <select
                    value={goalDraft.sex}
                    onChange={(e) => setGoalDraft({ ...goalDraft, sex: e.target.value })}
                    className={`mt-1 w-full rounded-2xl px-2 py-2.5 text-xs font-bold focus:outline-none ${softPill}`}
                  >
                    <option value="male">{lang === 'id' ? 'Pria' : 'Male'}</option>
                    <option value="female">{lang === 'id' ? 'Wanita' : 'Female'}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Aktivitas Harian' : 'Activity Level'}</label>
                <select
                  value={goalDraft.activityLevel}
                  onChange={(e) => setGoalDraft({ ...goalDraft, activityLevel: e.target.value })}
                  className={`mt-1 w-full rounded-2xl px-3 py-3 text-sm font-semibold focus:outline-none ${softPill}`}
                >
                  {ACTIVITY_LEVELS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {lang === 'id' ? a.idLabel : a.en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Target Laju (kg/minggu)' : 'Weekly Pace (kg/wk)'}</label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {WEEKLY_PACES.map((p) => (
                    <button
                      key={p}
                      onClick={() => setGoalDraft({ ...goalDraft, weeklyPace: p })}
                      className={`rounded-2xl py-2.5 text-sm font-bold transition ${goalDraft.weeklyPace === p ? 'bg-[#1D1D1F] text-white' : softPill
                        }`}
                    >
                      {p} kg
                    </button>
                  ))}
                </div>
              </div>
              <div className={`rounded-2xl p-3.5 text-center ${softPill}`}>
                <p className={`text-xs ${mutedText}`}>{lang === 'id' ? 'Estimasi target kalori otomatis' : 'Estimated calorie target'}</p>
                <p className="text-2xl font-extrabold text-[#48B84E] tabular-nums">
                  {formatComma(calculateNutritionPlan({ ...goalDraft, customMacrosEnabled: false }).baseCalories)} kcal
                </p>
              </div>
              <button
                onClick={() => {
                  setState((prev) => ({
                    ...prev,
                    profile: { ...goalDraft, customMacrosEnabled: false }
                  }));
                  setShowWeightGoalModal(false);
                  showToast(lang === 'id' ? 'Target kalori diperbarui!' : 'Goals updated!');
                }}
                className="w-full rounded-full bg-[#1D1D1F] py-3.5 text-sm font-bold text-white"
              >
                {t.saveChanges}
              </button>
            </div>
          </div>
        </AnimatedSheet>

        {/* 9. NUTRITION GOALS OVERRIDE MODAL */}
        <AnimatedSheet open={showNutritionModal} onClose={() => setShowNutritionModal(false)} dark={dark}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">{t.nutritionGoals}</h3>
              <button onClick={() => setShowNutritionModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-2xl p-3.5 mb-4 bg-[#E8F6E8] text-[#1C1C1E]">
              <span className="text-xs font-bold">
                {lang === 'id' ? 'Gunakan target makro manual' : 'Use custom macro override'}
              </span>
              <ToggleSwitch
                checked={state.profile.customMacrosEnabled}
                onChange={(val) =>
                  setState((p) => ({
                    ...p,
                    profile: {
                      ...p.profile,
                      customMacrosEnabled: val,
                      customCalories: plan.baseCalories,
                      customProtein: plan.protein,
                      customCarbs: plan.carbs,
                      customFat: plan.fat
                    }
                  }))
                }
              />
            </div>
            {state.profile.customMacrosEnabled ? (
              <div className="space-y-3">
                {[
                  { k: 'customCalories', label: 'Calories (kcal)' },
                  { k: 'customProtein', label: 'Protein (g)' },
                  { k: 'customCarbs', label: 'Carbs (g)' },
                  { k: 'customFat', label: 'Fat (g)' }
                ].map((f) => (
                  <div key={f.k} className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold">{f.label}</span>
                    <input
                      type="number"
                      value={state.profile[f.k]}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          profile: { ...p.profile, [f.k]: parseInt(e.target.value, 10) || 0 }
                        }))
                      }
                      className={`w-28 rounded-xl px-3 py-2 text-right text-sm font-bold focus:outline-none ${softPill}`}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className={`rounded-2xl p-4 space-y-2 text-sm ${softPill}`}>
                <div className="flex justify-between"><span>BMR</span><strong>{formatComma(plan.bmr)} kcal</strong></div>
                <div className="flex justify-between"><span>TDEE</span><strong>{formatComma(plan.tdee)} kcal</strong></div>
                <div className="flex justify-between"><span>{t.baseGoal}</span><strong className="text-[#48B84E]">{formatComma(plan.baseCalories)} kcal</strong></div>
                <div className="flex justify-between"><span>Protein / Karbo / Lemak</span><strong>{plan.protein} / {plan.carbs} / {plan.fat} g</strong></div>
              </div>
            )}
          </div>
        </AnimatedSheet>

        {/* 10. STEPS & MINI STEPPER MODAL */}
        <AnimatedSheet open={showStepsModal} onClose={() => setShowStepsModal(false)} dark={dark}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">{lang === 'id' ? 'Tambah Langkah / Mini Stepper' : 'Log Steps / Mini Stepper'}</h3>
              <button onClick={() => setShowStepsModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className={`text-xs font-semibold ${mutedText}`}>
                  {lang === 'id' ? 'Hitungan layar Mini Stepper (1 = kiri+kanan / 2 langkah)' : 'Mini Stepper count (1 = L+R / 2 steps)'}
                </label>
                <input
                  type="number"
                  value={stepperPairs}
                  onChange={(e) => setStepperPairs(e.target.value)}
                  className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                />
                <p className="mt-1 text-[11px] text-[#48B84E] font-semibold">
                  = {formatNum((parseInt(stepperPairs, 10) || 0) * 2)} {lang === 'id' ? 'langkah kaki' : 'steps'}
                </p>
              </div>
              <div>
                <label className={`text-xs font-semibold ${mutedText}`}>
                  {lang === 'id' ? 'Atau tambah langkah langsung' : 'Or add direct steps'}
                </label>
                <input
                  type="number"
                  value={stepsDirect}
                  onChange={(e) => setStepsDirect(e.target.value)}
                  placeholder="0"
                  className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                />
              </div>
              <button
                onClick={handleAddStepperSteps}
                className="w-full rounded-full bg-[#1D1D1F] py-3.5 text-sm font-bold text-white"
              >
                {lang === 'id' ? 'Simpan Langkah' : 'Save Steps'}
              </button>
            </div>
          </div>
        </AnimatedSheet>

        {/* 11. ACTIVITY MODAL */}
        <AnimatedSheet open={showActivityModal} onClose={() => setShowActivityModal(false)} dark={dark}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">{lang === 'id' ? 'Catat Aktivitas' : 'Log Activity'}</h3>
              <button onClick={() => setShowActivityModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                value={activityLabel}
                onChange={(e) => setActivityLabel(e.target.value)}
                placeholder="Jogging / Mini Stepper / Push-up"
                className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold focus:outline-none ${softPill}`}
              />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Durasi (menit)' : 'Minutes'}</label>
                  <input
                    type="number"
                    value={activityMins}
                    onChange={(e) => setActivityMins(e.target.value)}
                    className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
                <div>
                  <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Kalori Terbakar' : 'Burned (kcal)'}</label>
                  <input
                    type="number"
                    value={activityKcal}
                    onChange={(e) => setActivityKcal(e.target.value)}
                    className={`mt-1 w-full rounded-2xl px-4 py-3 text-sm font-bold focus:outline-none ${softPill}`}
                  />
                </div>
              </div>
              <button onClick={handleAddActivity} className="w-full rounded-full bg-[#1D1D1F] py-3.5 text-sm font-bold text-white">
                {lang === 'id' ? 'Tambahkan' : 'Add Activity'}
              </button>
            </div>
          </div>
        </AnimatedSheet>

        {/* 12. GEMINI API KEY MODAL */}
        <AnimatedSheet open={showApiModal} onClose={() => setShowApiModal(false)} dark={dark}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-extrabold">Gemini API Key</h3>
              <button onClick={() => setShowApiModal(false)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className={`text-xs leading-relaxed mb-4 ${mutedText}`}>
              {lang === 'id'
                ? 'API key disimpan 100% lokal di perangkatmu (localStorage) dan hanya dikirim ke endpoint Gemini saat kamu memindai foto makanan.'
                : 'Your API key is stored locally on this device (localStorage) and sent only directly to Gemini when scanning photos.'}
            </p>
            <input
              type="password"
              value={apiKeyDraft}
              onChange={(e) => setApiKeyDraft(e.target.value)}
              placeholder="AIza..."
              className={`w-full rounded-2xl px-4 py-3 text-sm font-mono focus:outline-none mb-3 ${softPill}`}
            />
            <label className={`text-xs font-semibold ${mutedText}`}>{lang === 'id' ? 'Model Gemini' : 'Gemini Model'}</label>
            <select
              value={apiModelDraft}
              onChange={(e) => setApiModelDraft(e.target.value)}
              className={`mt-1 mb-4 w-full rounded-2xl px-3.5 py-3 text-sm font-semibold focus:outline-none ${softPill}`}
            >
              {GEMINI_MODELS.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
            <div className="flex gap-2">
              {state.settings.geminiApiKey && (
                <button
                  onClick={() => {
                    setApiKeyDraft('');
                    setState((p) => ({ ...p, settings: { ...p.settings, geminiApiKey: '' } }));
                    setShowApiModal(false);
                    showToast(lang === 'id' ? 'API key dihapus' : 'API key removed');
                  }}
                  className="rounded-full bg-red-500/15 px-5 py-3.5 text-sm font-bold text-red-500"
                >
                  {lang === 'id' ? 'Hapus' : 'Clear'}
                </button>
              )}
              <button
                onClick={() => {
                  setState((p) => ({
                    ...p,
                    settings: { ...p.settings, geminiApiKey: apiKeyDraft.trim(), geminiModel: apiModelDraft }
                  }));
                  setShowApiModal(false);
                  showToast(lang === 'id' ? 'API key tersimpan!' : 'API key saved!');
                }}
                className="flex-1 rounded-full bg-[#1D1D1F] py-3.5 text-sm font-bold text-white"
              >
                {t.saveChanges}
              </button>
            </div>
          </div>
        </AnimatedSheet>

        {/* 13. ARTICLE READER */}
        <AnimatedSheet open={!!selectedArticle} onClose={() => setSelectedArticle(null)} dark={dark}>
          {selectedArticle && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{selectedArticle.emoji}</span>
                <button onClick={() => setSelectedArticle(null)} className={`flex h-9 w-9 items-center justify-center rounded-full ${softPill}`}>
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="text-xl font-extrabold mb-3">
                {lang === 'id' ? selectedArticle.titleId : selectedArticle.titleEn}
              </h3>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                {lang === 'id' ? selectedArticle.bodyId : selectedArticle.bodyEn}
              </p>
            </div>
          )}
        </AnimatedSheet>

        {/* 14. STREAK FULL-SCREEN MODAL */}
        <AnimatedSheet open={showStreak} onClose={() => setShowStreak(false)} dark={dark} fullScreen>
          <div className="flex h-full flex-col justify-between p-6">
            <div className="flex justify-end">
              <button onClick={() => setShowStreak(false)} className={`flex h-10 w-10 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center">
                <span
                  className="text-[128px] font-black leading-none text-[#F7B91E] select-none"
                  style={{ WebkitTextStroke: '4px #2B2B2D' }}
                >
                  {stats.currentStreak}
                </span>
                <Sparkles className="absolute -top-2 -right-8 h-9 w-9 fill-[#F7B91E] text-[#2B2B2D]" />
                <Sparkles className="absolute bottom-6 -left-9 h-6 w-6 fill-[#F7B91E] text-[#2B2B2D]" />
              </div>
              <h2 className="mt-2 text-3xl font-extrabold">{t.daysStreak}</h2>
              <p className={`mt-2 text-sm ${mutedText}`}>
                {stats.currentStreak > 0 ? t.streakSubPos : t.streakSubZero}
              </p>

              {/* 7-Day Check Pills */}
              <div className="mt-8 grid grid-cols-7 gap-1.5">
                {last7Days.map((dk) => {
                  const d = parseDateKey(dk);
                  const lbl = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][d.getDay()];
                  const done = stats.trackingSet.has(dk);
                  const isToday = dk === todayKey();
                  return (
                    <div
                      key={dk}
                      className={`rounded-2xl py-2.5 flex flex-col items-center gap-2 border ${isToday
                          ? dark
                            ? 'border-white/25 bg-white/5'
                            : 'border-[#D1D5DB] bg-white'
                          : 'border-transparent'
                        }`}
                    >
                      <span className={`text-[10px] font-bold ${isToday ? '' : mutedText}`}>{lbl}</span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full ${done ? 'bg-[#F7B91E] text-[#1C1C1E]' : softPill
                          }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <button
              onClick={() => setShowStreak(false)}
              className={`w-full rounded-full py-4 text-sm font-bold ${dark ? 'bg-white text-[#1C1C1E]' : 'bg-[#F0F1F4] text-[#1C1C1E]'
                }`}
            >
              {t.continueBtn}
            </button>
          </div>
        </AnimatedSheet>

        {/* 15. SETTINGS SCREEN */}
        <AnimatedSheet open={showSettings} onClose={() => setShowSettings(false)} dark={dark} fullScreen>
          <div className="flex h-full flex-col overflow-y-auto px-5 py-6 no-scrollbar">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-3xl font-extrabold tracking-tight">{t.settings}</h2>
              <button onClick={() => setShowSettings(false)} className={`flex h-10 w-10 items-center justify-center rounded-full ${softPill}`}>
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 2 Dark Stat Cards */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="rounded-[24px] bg-[#1D1D1F] p-4 text-white">
                <p className="text-[10px] font-bold leading-tight text-white/60 uppercase">{t.daysTracking}</p>
                <p className="mt-4 text-3xl font-extrabold tabular-nums">{stats.totalTrackingDays}</p>
              </div>
              <div className="rounded-[24px] bg-[#1D1D1F] p-4 text-white">
                <p className="text-[10px] font-bold leading-tight text-white/60 uppercase">{t.daysAchieved}</p>
                <p className="mt-4 text-3xl font-extrabold tabular-nums flex items-center gap-2">
                  {stats.totalAchievedDays} <span className="text-2xl">🏆</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowStats(true)}
              className={`mb-6 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold ${softPill} active:scale-[0.98] transition`}
            >
              <BarChart3 className="h-4 w-4" />
              <span>{t.viewStats}</span>
            </button>

            <p className={`text-xs font-bold mb-2 ${mutedText}`}>{t.healthData}</p>
            <div className={`rounded-[24px] overflow-hidden mb-5 ${cardBg}`}>
              <button
                onClick={() => {
                  setGoalDraft({ ...state.profile });
                  setShowWeightGoalModal(true);
                }}
                className="flex w-full items-center justify-between px-4 py-3.5"
              >
                <span className="flex items-center gap-3 text-sm font-semibold">
                  <Scale className={`h-5 w-5 ${mutedText}`} /> {t.weightGoal}
                </span>
                <span className="flex items-center gap-1 text-sm font-bold text-[#E3A018]">
                  {calcWeightDisplay(tarW, metric)} <ChevronRight className="h-4 w-4 opacity-50" />
                </span>
              </button>
              <div className={`h-px mx-4 ${dark ? 'bg-white/5' : 'bg-[#F0F2F5]'}`} />
              <button
                onClick={() => setShowNutritionModal(true)}
                className="flex w-full items-center justify-between px-4 py-3.5"
              >
                <span className="flex items-center gap-3 text-sm font-semibold">
                  <Heart className={`h-5 w-5 ${mutedText}`} /> {t.nutritionGoals}
                </span>
                <ChevronRight className={`h-4 w-4 ${mutedText}`} />
              </button>
            </div>

            <p className={`text-xs font-bold mb-2 ${mutedText}`}>{t.appSettings}</p>
            <div className={`rounded-[24px] overflow-hidden mb-6 ${cardBg}`}>
              {/* Gemini API Key */}
              <button
                onClick={() => {
                  setApiKeyDraft(state.settings.geminiApiKey);
                  setApiModelDraft(state.settings.geminiModel);
                  setShowApiModal(true);
                }}
                className="flex w-full items-center justify-between px-4 py-3.5"
              >
                <span className="flex items-center gap-3 text-sm font-semibold">
                  <Key className={`h-5 w-5 ${mutedText}`} /> Gemini API Key
                </span>
                <span className={`text-xs font-bold ${state.settings.geminiApiKey ? 'text-[#48B84E]' : 'text-[#E3A018]'}`}>
                  {state.settings.geminiApiKey ? (lang === 'id' ? 'Aktif' : 'Saved') : (lang === 'id' ? 'Belum diatur' : 'Not set')}
                </span>
              </button>
              <div className={`h-px mx-4 ${dark ? 'bg-white/5' : 'bg-[#F0F2F5]'}`} />

              {/* Burned Calories */}
              <div className="flex items-center justify-between px-4 py-3.5">
                <div className="flex items-center gap-3 pr-2">
                  <Flame className={`h-5 w-5 shrink-0 ${mutedText}`} />
                  <div>
                    <p className="text-sm font-semibold">{t.burnedCalories}</p>
                    <p className={`text-[11px] ${mutedText}`}>{t.burnedSub}</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={state.settings.addBurnedCalories}
                  onChange={(v) => setState((p) => ({ ...p, settings: { ...p.settings, addBurnedCalories: v } }))}
                />
              </div>
              <div className={`h-px mx-4 ${dark ? 'bg-white/5' : 'bg-[#F0F2F5]'}`} />

              {/* Metric System */}
              <div className="flex items-center justify-between px-4 py-3.5">
                <div className="flex items-center gap-3 pr-2">
                  <Scale className={`h-5 w-5 shrink-0 ${mutedText}`} />
                  <div>
                    <p className="text-sm font-semibold">{t.metricSys}</p>
                    <p className={`text-[11px] ${mutedText}`}>{t.metricSub}</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={state.settings.metric}
                  onChange={(v) => setState((p) => ({ ...p, settings: { ...p.settings, metric: v } }))}
                />
              </div>
              <div className={`h-px mx-4 ${dark ? 'bg-white/5' : 'bg-[#F0F2F5]'}`} />

              {/* Dark Mode */}
              <div className="flex items-center justify-between px-4 py-3.5">
                <div className="flex items-center gap-3 pr-2">
                  {dark ? <Moon className={`h-5 w-5 shrink-0 ${mutedText}`} /> : <Sun className={`h-5 w-5 shrink-0 ${mutedText}`} />}
                  <div>
                    <p className="text-sm font-semibold">{t.darkMode}</p>
                    <p className={`text-[11px] ${mutedText}`}>{t.darkSub}</p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={state.settings.darkMode}
                  onChange={(v) => setState((p) => ({ ...p, settings: { ...p.settings, darkMode: v } }))}
                />
              </div>
              <div className={`h-px mx-4 ${dark ? 'bg-white/5' : 'bg-[#F0F2F5]'}`} />

              {/* Language */}
              <button
                onClick={() =>
                  setState((p) => ({
                    ...p,
                    settings: { ...p.settings, language: p.settings.language === 'id' ? 'en' : 'id' }
                  }))
                }
                className="flex w-full items-center justify-between px-4 py-3.5"
              >
                <span className="flex items-center gap-3 text-sm font-semibold">
                  <Globe className={`h-5 w-5 ${mutedText}`} /> {t.language}
                </span>
                <span className="text-sm font-bold text-[#E3A018]">
                  {lang === 'id' ? 'Indonesia' : 'English'}
                </span>
              </button>
              <div className={`h-px mx-4 ${dark ? 'bg-white/5' : 'bg-[#F0F2F5]'}`} />

              {/* Reset Data */}
              <button
                onClick={() => {
                  if (window.confirm(lang === 'id' ? 'Hapus semua data lokal CalculatorLife?' : 'Reset all local CalculatorLife data?')) {
                    localStorage.removeItem(STORAGE_KEY);
                    setState(defaultState());
                    setShowSettings(false);
                    showToast(lang === 'id' ? 'Data di-reset' : 'Data reset');
                  }
                }}
                className="flex w-full items-center justify-between px-4 py-3.5 text-red-500"
              >
                <span className="flex items-center gap-3 text-sm font-semibold">
                  <RotateCcw className="h-5 w-5" /> {t.beginAgain}
                </span>
                <ChevronRight className="h-4 w-4 opacity-50" />
              </button>
            </div>
            <p className={`text-center text-[11px] pb-6 ${mutedText}`}>CalculatorLife • Offline-First</p>
          </div>
        </AnimatedSheet>

        {/* 16. STATISTICS SCREEN */}
        <AnimatedSheet open={showStats} onClose={() => setShowStats(false)} dark={dark} fullScreen>
          <div className="flex h-full flex-col overflow-y-auto px-5 py-6 no-scrollbar">
            <div className="flex items-center justify-between mb-5">
              <button onClick={() => setShowStats(false)} className={`flex h-10 w-10 items-center justify-center rounded-full ${softPill}`}>
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h2 className="text-lg font-extrabold">{t.statistics}</h2>
              <div className="w-10" />
            </div>

            {/* 2x2 Summary Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="rounded-[24px] bg-[#1D1D1F] p-4 text-white">
                <p className="text-[10px] font-bold text-white/60 uppercase">{t.daysTracking}</p>
                <p className="mt-4 text-3xl font-extrabold tabular-nums">{stats.totalTrackingDays}</p>
              </div>
              <div className="rounded-[24px] bg-[#1D1D1F] p-4 text-white">
                <p className="text-[10px] font-bold text-white/60 uppercase">{t.daysAchieved}</p>
                <p className="mt-4 text-3xl font-extrabold tabular-nums flex items-center gap-2">
                  {stats.totalAchievedDays} <span className="text-2xl">🏆</span>
                </p>
              </div>
              <div className={`rounded-[24px] p-4 ${cardBg}`}>
                <p className={`text-[10px] font-bold uppercase ${mutedText}`}>{t.currentStreak}</p>
                <p className="mt-4 text-3xl font-extrabold tabular-nums">{stats.currentStreak}</p>
              </div>
              <div className={`rounded-[24px] p-4 ${cardBg}`}>
                <p className={`text-[10px] font-bold uppercase ${mutedText}`}>{t.longestStreak}</p>
                <p className="mt-4 text-3xl font-extrabold tabular-nums">{stats.longestStreak}</p>
              </div>
            </div>

            {/* Chart 1: Daily Calorie Intake */}
            <div className="mb-6">
              <h3 className="text-base font-bold mb-2">
                {t.dailyCalIntake} <span className={mutedText}>(kcal)</span>
              </h3>
              <div className={`rounded-[24px] p-3 ${cardBg}`}>
                {renderStatBarChart(
                  last7Days.map((dk) => ({
                    date: dk,
                    value: (state.logs[dk]?.meals || []).reduce((s, m) => s + (Number(m.calories) || 0), 0),
                    isCheat: (state.logs[dk]?.cheatMealKcal || 0) > 0
                  })),
                  '#F7B91E',
                  'stripeCal',
                  plan.baseCalories
                )}
                <div className="mt-2 flex justify-center gap-4 text-[11px] font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#F7B91E]" /> {t.weekdays}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 border-t-2 border-dashed border-[#B88E8E]" /> {t.goalLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Chart 2: Activity Burned */}
            <div className="mb-6">
              <h3 className="text-base font-bold mb-2">
                {t.activityBurned} <span className={mutedText}>(kcal)</span>
              </h3>
              <div className={`rounded-[24px] p-3 ${cardBg}`}>
                {renderStatBarChart(
                  last7Days.map((dk) => ({
                    date: dk,
                    value: state.logs[dk]?.burnedKcal || 0,
                    isCheat: (state.logs[dk]?.cheatMealKcal || 0) > 0
                  })),
                  '#48B84E',
                  'stripeAct',
                  300
                )}
              </div>
            </div>

            {/* Chart 3: Water Intake */}
            <div className="mb-8">
              <h3 className="text-base font-bold mb-2">
                {t.dailyWaterIntake} <span className={mutedText}>({waterUnit})</span>
              </h3>
              <div className={`rounded-[24px] p-3 ${cardBg}`}>
                {(() => {
                  const pts = last7Days.map((dk) => ({
                    date: dk,
                    value: metric
                      ? state.logs[dk]?.waterMl || 0
                      : mlToOz(state.logs[dk]?.waterMl || 0),
                    isCheat: false
                  }));
                  const hasWater = pts.some((p) => p.value > 0);
                  return renderStatBarChart(
                    pts,
                    '#4E7EF2',
                    'stripeWat',
                    metric ? state.profile.waterGoalMl : mlToOz(state.profile.waterGoalMl),
                    !hasWater ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-white/75 dark:bg-[#1C1C1F]/80 backdrop-blur-[1px] px-6 text-center">
                        <p className="text-sm font-extrabold">{t.statsEmpty}</p>
                        <p className={`mt-1 text-xs ${mutedText}`}>{t.statsEmptySub}</p>
                        <button
                          onClick={() => {
                            setShowStats(false);
                            setShowSettings(false);
                            setShowWaterModal(true);
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2.5 text-xs font-bold text-white"
                        >
                          <Droplets className="h-3.5 w-3.5 fill-white" /> {t.trackWater}
                        </button>
                      </div>
                    ) : null
                  );
                })()}
              </div>
            </div>
          </div>
        </AnimatedSheet>
      </div>
    </div>
  );
}
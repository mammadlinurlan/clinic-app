export type Service = {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  details: string;
  duration: string;
  price: string;
  popular?: boolean;
  gradient: string;
};

export type Doctor = {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  subspecialty: string;
  experience: number;
  rating: number;
  reviews: number;
  bio: string;
  treatments: string[];
  gradient: string;
  available: boolean;
};

export type Program = {
  id: string;
  title: string;
  trainerId: string;
  trainerName: string;
  category: string;
  level: "Başlanğıc" | "Orta" | "İrəliləmiş" | "Ekspert";
  duration: string;
  format: "Üz-üzə" | "Hibrid" | "Canlı Online";
  location: string;
  price: number;
  currency: string;
  enrolled: number;
  maxSeats: number;
  nextDate: string;
  description: string;
  highlights: string[];
  gradient: string;
  certified: boolean;
};

export type Trainer = {
  id: string;
  name: string;
  initials: string;
  title: string;
  specialty: string;
  experience: number;
  students: number;
  programs: number;
  rating: number;
  reviews: number;
  bio: string;
  longBio: string;
  certifications: string[];
  programIds: string[];
  gradient: string;
  featured?: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  initials: string;
  role: string;
  rating: number;
  text: string;
  gradient: string;
  type: "clinic" | "academy";
};

// ─────────────────────────────────────────────
// KLİNİKA XİDMƏTLƏRİ
// ─────────────────────────────────────────────

export const services: Service[] = [
  {
    id: "botox",
    name: "Botoks & Dysport",
    category: "İnyeksiyalar",
    icon: "◈",
    description:
      "Mimika xətlərini hamarlamaq və təbii görünüşlü cavanlaşma əldə etmək üçün dəqiq neyromodulyator müalicələri.",
    details:
      "Ekspert mütəxəssislərimiz hədəflənmiş əzələləri rahatlatmaq üçün qabaqcıl texnikalardan istifadə edir, üz ifadələrini qoruyaraq qırışları azaldır. Nəticələr 3–6 ay davam edir.",
    duration: "30–45 dəq",
    price: "250 AZN-dən",
    popular: true,
    gradient: "from-sky-400 to-blue-500",
  },
  {
    id: "fillers",
    name: "Dermal Fillerlər",
    category: "İnyeksiyalar",
    icon: "✦",
    description:
      "Həcm bərpası, dodaqların böyüdülməsi və üz konturlaşdırması üçün premium hialüronik turşu fillerləri.",
    details:
      "Juvederm və Restylane kimi sənayenin aparıcı brendlərindən istifadə edərək itirilmiş həcmi bərpa edir, dodaqları böyüdür və üz konturlarını müəyyənləşdiririk.",
    duration: "45–60 dəq",
    price: "400 AZN-dən",
    popular: true,
    gradient: "from-violet-400 to-purple-500",
  },
  {
    id: "laser-resurfacing",
    name: "Lazer Yeniləmə",
    category: "Lazer",
    icon: "◎",
    description:
      "Dəri toxumasını, tonunu yaxşılaşdırmaq və yaşlanma əlamətlərini azaltmaq üçün qabaqcıl fraksiyonel lazer texnologiyası.",
    details:
      "CO2 və Erbium fraksiyonel lazerlər kollagen istehsalını stimullaşdıraraq günəş zərərini, çapıqları, xırda xətləri və qeyri-bərabər toxumanı müalicə edir.",
    duration: "60–90 dəq",
    price: "800 AZN-dən",
    gradient: "from-rose-400 to-orange-500",
  },
  {
    id: "prp-therapy",
    name: "PRP Terapiyası",
    category: "Regenerativ",
    icon: "⊕",
    description:
      "Öz bədəninizin böyümə faktorlarından istifadə edərək təbii dəri yenilənməsini təmin edən trombositlə zəngin plazma müalicəsi.",
    details:
      "PRP öz konsentratlı trombositlərinizlə kollagen və elastin istehsalını stimullaşdırır, dəri keyfiyyətini yaxşılaşdırır və saç tökülməsini azaldır.",
    duration: "60 dəq",
    price: "600 AZN-dən",
    gradient: "from-amber-400 to-rose-500",
  },
  {
    id: "chemical-peel",
    name: "Kimyəvi Peelinq",
    category: "Dəri Bakımı",
    icon: "◑",
    description:
      "Donuqluq və zərərin altından təzə, parlaq dərini ortaya çıxaran tibbi dərəcəli kimyəvi exfoliasiya.",
    details:
      "Səthi qlisol turşusundan dərin TCA peelinqinə qədər piqmentasiya, akne, xırda xətlər və ümumi dəri yenilənməsi üçün peelinq protokolunu fərdiləşdiririk.",
    duration: "30–60 dəq",
    price: "200 AZN-dən",
    gradient: "from-teal-400 to-cyan-500",
  },
  {
    id: "microneedling",
    name: "RF Mikroiynə",
    category: "Dəri Gərginləşdirməsi",
    icon: "⬡",
    description:
      "Transformativ nəticələr üçün kollagen induksiyasını dəri gərginləşdirməsi ilə birləşdirən radiotezlik mikroiynə terapiyası.",
    details:
      "Morpheus8 və oxşar RF mikroiynə cihazları üzü, boynu və bədəni dramatik şəkildə gərginləşdirmək və cavanlaşdırmaq üçün dərin dəri qatlarına dəqiq enerji çatdırır.",
    duration: "60–75 dəq",
    price: "700 AZN-dən",
    popular: true,
    gradient: "from-indigo-400 to-violet-500",
  },
  {
    id: "hifu",
    name: "HIFU Qaldırma",
    category: "Cərrahiyyəsiz",
    icon: "△",
    description:
      "Cərrahi müdaxiləsiz qaldıran və gərginləşdirən yüksək intensivlikli fokuslanan ultrasəs — cərrahiyyəsiz üz dartma.",
    details:
      "HIFU texnologiyası SMAS təbəqəsini hədəf alaraq qaşları qaldırmaq, boynu gərginləşdirmək və çənə xəttini müəyyənləşdirmək üçün dəqiq ultrasəs enerjisi çatdırır.",
    duration: "90 dəq",
    price: "1.200 AZN-dən",
    gradient: "from-sky-400 to-teal-500",
  },
  {
    id: "body-contouring",
    name: "Bədən Konturlaşdırması",
    category: "Bədən",
    icon: "◉",
    description:
      "İdeal fiziki görünüşünüzü formalaşdırmaq üçün cərrahiyyəsiz yağ azaltma və əzələ tonlama müalicələri.",
    details:
      "Hədəflənmiş yağ azaltma və əzələ müəyyənləşdirməsi üçün kryolipoliz, radiotezlik və elektromaqnit əzələ stimulyasiyasını birləşdiririk.",
    duration: "45–60 dəq",
    price: "500 AZN-dən",
    gradient: "from-emerald-400 to-teal-500",
  },
];

// ─────────────────────────────────────────────
// HƏKİMLƏR
// ─────────────────────────────────────────────

export const doctors: Doctor[] = [
  {
    id: "dr-sarah-chen",
    name: "Dr. Sarah Chen",
    initials: "SC",
    specialty: "Estetik Tibb",
    subspecialty: "İnyeksiyalar & Dəri Cavanlaşdırması",
    experience: 14,
    rating: 4.9,
    reviews: 312,
    bio: "Qabaqcıl iynə texnikaları və kompleks üz cavanlaşdırması üzrə 14 illik ixtisası olan sertifikatlı həkim. Harvard Tibb Məktəbində təhsil almışdır.",
    treatments: ["Botoks", "Dermal Fillerlər", "PRP", "Kimyəvi Peelinq"],
    gradient: "from-rose-400 to-pink-500",
    available: true,
  },
  {
    id: "dr-james-walker",
    name: "Dr. James Walker",
    initials: "JW",
    specialty: "Lazer Tibbi",
    subspecialty: "Lazer & Enerji Əsaslı Cihazlar",
    experience: 11,
    rating: 4.8,
    reviews: 228,
    bio: "Foto-zədə düzəldilməsi, çapıq bərpası və dəri yenilənməsi üzrə ixtisaslaşmış qabaqcıl lazer müalicələrinin öncülü. Amerikan Dermatoloji Akademiyasının üzvü.",
    treatments: ["Lazer Yeniləmə", "RF Mikroiynə", "HIFU", "Bədən Konturlaşdırması"],
    gradient: "from-sky-400 to-blue-500",
    available: true,
  },
  {
    id: "dr-amara-osei",
    name: "Dr. Amara Osei",
    initials: "AO",
    specialty: "Regenerativ Tibb",
    subspecialty: "PRP & Bioloji Müalicələr",
    experience: 9,
    rating: 4.9,
    reviews: 184,
    bio: "PRP terapiyası və dəri mikrobiom optimallaşdırması üzrə dərin ixtisası olan regenerativ estetik müalicələr üzrə mütəxəssis. Regenerativ estetika sahəsində tədqiqatçı.",
    treatments: ["PRP Terapiyası", "RF Mikroiynə", "Kimyəvi Peelinq", "Botoks"],
    gradient: "from-teal-400 to-emerald-500",
    available: true,
  },
  {
    id: "dr-elena-russo",
    name: "Dr. Elena Russo",
    initials: "ER",
    specialty: "Üz Estetikası",
    subspecialty: "Üz Heykəltəraşlığı & Konturlaşdırması",
    experience: 16,
    rating: 5.0,
    reviews: 421,
    bio: "Üz harmoniyasını mənimsəməkdə 16 illik təcrübəsi olan beynəlxalq estetik sənətkar. Təbii nəticələri ilə tanınan, hər pasiyentin xüsusiyyətlərini nəzərə alan fərdi yanaşması ilə məşhurdur.",
    treatments: ["Dermal Fillerlər", "Botoks", "HIFU", "Kimyəvi Peelinq"],
    gradient: "from-violet-400 to-purple-500",
    available: false,
  },
  {
    id: "dr-marcus-lee",
    name: "Dr. Marcus Lee",
    initials: "ML",
    specialty: "Bədən Estetikası",
    subspecialty: "Bədən Konturlaşdırması & Heykəltəraşlığı",
    experience: 10,
    rating: 4.7,
    reviews: 156,
    bio: "Cərrahiyyə müdaxiləsi olmadan əsaslı bədən transformasiyası üçün ən son texnologiyaları birləşdirən konturlaşdırma və gərginləşdirmə nəticələri üzrə ekspert.",
    treatments: ["Bədən Konturlaşdırması", "Lazer Yeniləmə", "HIFU", "RF Mikroiynə"],
    gradient: "from-amber-400 to-orange-500",
    available: true,
  },
  {
    id: "dr-nina-patel",
    name: "Dr. Nina Patel",
    initials: "NP",
    specialty: "Dermatoloji",
    subspecialty: "Tibbi & Kosmetik Dermatoloji",
    experience: 12,
    rating: 4.8,
    reviews: 267,
    bio: "Tibbi və estetik dermatoloji arasındakı sahədə ixtisaslaşan, kompleks dəri sağlamlığı həlləri təqdim edən ikiqat ixtisaslı dermatologiya həkimi.",
    treatments: ["Kimyəvi Peelinq", "PRP Terapiyası", "Lazer Yeniləmə", "Botoks"],
    gradient: "from-indigo-400 to-blue-500",
    available: true,
  },
];

// ─────────────────────────────────────────────
// TƏLİMÇİLƏR
// ─────────────────────────────────────────────

export const trainers: Trainer[] = [
  {
    id: "dr-emma-wilson",
    name: "Dr. Emma Wilson",
    initials: "EW",
    title: "Baş Təlimçi — İnyeksiyalar",
    specialty: "Qabaqcıl İnyeksiya Texnikaları",
    experience: 18,
    students: 2400,
    programs: 6,
    rating: 4.9,
    reviews: 892,
    bio: "Dünyaca tanınan iynə texnikaları üzrə təlimçi və beynəlxalq estetik konfransların əsas natiqidir.",
    longBio:
      "Dr. Emma Wilson Avropa və Şimali Amerikanın ən çox axtarılan iynə texnikaları təlimçilərindən biridir. 18 illik klinik və tədris təcrübəsi ilə 40 ölkədə 2.400-dən çox tibb mütəxəssisini hazırlamışdır. Onun unikal tədris metodologiyası anatomik dəqiqliyi bədii görüşlə birləşdirir. Avropa Estetik Tibb Akademiyasının əsas fakültə üzvüdür və 40-dan çox peer-review məqalə dərc etmişdir.",
    certifications: [
      "BCAM Sertifikatlı Təlimçi",
      "AAAM Üzvü",
      "Allergan Fakültə",
      "Galderma Səfiri",
      "ISO 9001 Tədris Provayderi",
    ],
    programIds: ["botox-masterclass", "advanced-fillers", "facial-anatomy-cadaver"],
    gradient: "from-violet-400 to-purple-500",
    featured: true,
  },
  {
    id: "dr-rafael-costa",
    name: "Dr. Rafael Costa",
    initials: "RC",
    title: "Baş Təlimçi — Lazer & Cihazlar",
    specialty: "Lazer & Enerji Əsaslı Cihazlar",
    experience: 15,
    students: 1800,
    programs: 5,
    rating: 4.8,
    reviews: 634,
    bio: "Sinergistik müalicə nəticələri üçün çoxsaylı enerji əsaslı texnologiyaları birləşdirmə üzrə öncüldür.",
    longBio:
      "Dr. Rafael Costa tibb mütəxəssislərinin enerji əsaslı cihazlara yanaşmasını inqilab etmişdir. Onun hərtərəfli tədris proqramları lazer, ultrasəs, radiotezlik və elektromaqnit cihazların fizikasını, biologiyasını və klinik tətbiqini əhatə edir. Beynəlxalq miqyasda tanınan bir mütəxəssis olaraq Avropa, Asiya və Amerikanın aparıcı institutlarında mütəxəssisləri hazırlayır.",
    certifications: [
      "ASLMS Üzvü",
      "ISDS Sertifikatlı",
      "Cutera Sertifikatlı Təlimçi",
      "Candela Master Fakültə",
      "ISO 9001 Tədris Provayderi",
    ],
    programIds: ["laser-masterclass", "rf-microneedling-cert", "hifu-certification"],
    gradient: "from-sky-400 to-blue-500",
    featured: true,
  },
  {
    id: "dr-yuki-tanaka",
    name: "Dr. Yuki Tanaka",
    initials: "YT",
    title: "Ekspert Təlimçi — Üz Anatomiyası",
    specialty: "Üz Anatomiyası & Təhlükəsizlik",
    experience: 20,
    students: 3100,
    programs: 4,
    rating: 5.0,
    reviews: 1204,
    bio: "Əsaslı cəsəd anatomiyası tədrisini qlobal standarta çeviren anatomist və estetik həkim.",
    longBio:
      "Həm praktiki anatomist, həm də estetik həkim kimi 20 illik təcrübəsi ilə Dr. Yuki Tanaka estetik təhlükəsizlik tədrisinin qızıl standartını yaratmışdır. Onun cəsəd diseksiyası masterclassları 3.100-dən çox mütəxəssisi hazırlamış və dünyada aparıcı klinikalar üçün məcburi sertifikat proqramına çevrilmişdir. Dr. Tanaka anatomik elmi klinik praktika ilə birləşdirmə qabiliyyəti onu estetik tibbdə ən çox axtarılan təhlükəsizlik müəllimi etmişdir.",
    certifications: [
      "FRCR Anatomiya Üzvü",
      "BCAM Master Təlimçi",
      "Anatomiya Fakültəsi — Imperial College London",
      "ÜST Estetik Təhlükəsizlik Məsləhətçisi",
    ],
    programIds: ["facial-anatomy-cadaver", "danger-zones-masterclass"],
    gradient: "from-rose-400 to-pink-500",
    featured: true,
  },
  {
    id: "dr-pierre-dubois",
    name: "Dr. Pierre Dubois",
    initials: "PD",
    title: "Təlimçi — Dəri Sağlamlığı & Peelinq",
    specialty: "Kimyəvi Peelinq & Dəri Regenerasiyası",
    experience: 13,
    students: 980,
    programs: 3,
    rating: 4.8,
    reviews: 412,
    bio: "Kimyəvi peelinq elmi və fərdiləşdirilmiş dəri regenerasiyası protokollarında ixtisaslaşmış Fransız dermatologu.",
    longBio:
      "Parisdə yerləşən Dr. Pierre Dubois, Fransız dermatoloji ənənəsinin dəqiqliyini estetik dəri regenerasiyasına gətirir. Kimyəvi peelinq üzrə tədris proqramları peelinq kimyası, dəri biologiyası və pasiyent seçimini qeyri-adi dərinlikdə əhatə etməsi ilə fərqlənir. Avropa və Yaxın Şərqdə klinikalarda istifadə edilən xüsusi tədris kurrikulumu hazırlamışdır.",
    certifications: [
      "Fransız Dermatoloji Cəmiyyəti",
      "EADV Üzvü",
      "PCA Skin Sertifikatlı Müəllim",
      "OBAGI Həkim Təlimçisi",
    ],
    programIds: ["chemical-peel-certification", "skin-health-program"],
    gradient: "from-teal-400 to-cyan-500",
    featured: false,
  },
];

// ─────────────────────────────────────────────
// TƏDRİS PROQRAMLARI
// ─────────────────────────────────────────────

export const programs: Program[] = [
  {
    id: "botox-masterclass",
    title: "Botoks & Neyrotoksin Masterclass",
    trainerId: "dr-emma-wilson",
    trainerName: "Dr. Emma Wilson",
    category: "İnyeksiyalar",
    level: "Orta",
    duration: "2 Gün",
    format: "Üz-üzə",
    location: "London, Böyük Britaniya",
    price: 1800,
    currency: "AZN",
    enrolled: 18,
    maxSeats: 24,
    nextDate: "14–15 İyul, 2026",
    description:
      "Qabaqcıl botulinum toksin yerləşdirməsini, anatomik təhlükəli zonaları, kombinasiya müalicələrini və ağırlaşmaların idarəsini əhatə edən hərtərəfli iki günlük masterclass. Canlı model sessiyaları daxildir.",
    highlights: [
      "Əsasların kənarındakı qabaqcıl yerləşdirmə texnikaları",
      "Canlı modellərlə tam üz müalicə protokolu",
      "Ağırlaşma idarəsi & geri çevirmə",
      "Fərdi müalicə dizaynı",
      "BCAM sertifikatı daxildir",
    ],
    gradient: "from-violet-400 to-purple-500",
    certified: true,
  },
  {
    id: "advanced-fillers",
    title: "Qabaqcıl Dermal Filler Texnikaları",
    trainerId: "dr-emma-wilson",
    trainerName: "Dr. Emma Wilson",
    category: "İnyeksiyalar",
    level: "İrəliləmiş",
    duration: "3 Gün",
    format: "Üz-üzə",
    location: "London, Böyük Britaniya",
    price: 2600,
    currency: "AZN",
    enrolled: 12,
    maxSeats: 16,
    nextDate: "5–7 Avqust, 2026",
    description:
      "Struktur həcmləndirmə, orta üz cavanlaşdırması, çənə xətti müəyyənləşdirməsi və cərrahiyyəsiz burun estetikasını əhatə edən qabaqcıl filler texnikaları üzrə üç günlük intensiv. Tələb: 100+ filler halı.",
    highlights: [
      "Struktur & estetik həcmləndirmə",
      "Orta üz & gözyaşı oluğu düzəltməsi",
      "Çənə xətti & çənə böyüdülməsi",
      "Cərrahiyyəsiz burun estetikası texnikası",
      "Canlı pasiyent işi ilə tam sertifikat",
    ],
    gradient: "from-rose-400 to-pink-500",
    certified: true,
  },
  {
    id: "laser-masterclass",
    title: "Lazer & Işıq Terapiyası Sertifikatı",
    trainerId: "dr-rafael-costa",
    trainerName: "Dr. Rafael Costa",
    category: "Lazer",
    level: "Başlanğıc",
    duration: "2 Gün",
    format: "Üz-üzə",
    location: "Dubai, BƏƏ",
    price: 1400,
    currency: "AZN",
    enrolled: 20,
    maxSeats: 30,
    nextDate: "22–23 İyul, 2026",
    description:
      "Lazer fizikası, təhlükəsizlik, dəri tipləri və əsas lazer platformalarının əməliyyatını əhatə edən əsas sertifikat proqramı. Enerji cihazlarına yeni başlayan mütəxəssislər üçün idealdır.",
    highlights: [
      "Lazer fizikası & toxuma qarşılıqlı təsiri",
      "Fitzpatrick dəri tipi & müalicə planlaması",
      "6 lazer platformasında praktiki təlim",
      "Təhlükəsizlik & ağırlaşma protokolları",
      "Tamamlama sertifikatı",
    ],
    gradient: "from-sky-400 to-blue-500",
    certified: true,
  },
  {
    id: "rf-microneedling-cert",
    title: "RF Mikroiynə Sertifikatı",
    trainerId: "dr-rafael-costa",
    trainerName: "Dr. Rafael Costa",
    category: "Lazer",
    level: "Orta",
    duration: "1 Gün",
    format: "Üz-üzə",
    location: "Berlin, Almaniya",
    price: 950,
    currency: "AZN",
    enrolled: 14,
    maxSeats: 20,
    nextDate: "28 İyul, 2026",
    description:
      "Morpheus8, Genius və Sylfirm X protokolları daxil olmaqla radiotezlik mikroiynə üzrə intensiv bir günlük sertifikat. Üz və bədən konturlaşdırması üçün parametr optimallaşdırmasını əhatə edir.",
    highlights: [
      "Morpheus8, Genius & Sylfirm X protokolları",
      "Üz, boyun & bədən müalicə xəritələri",
      "PRP & dəri bakımı ilə kombinasiya",
      "Əvvəl/sonra fotoqrafiya & sənədləşmə",
      "Cihaz-spesifik sertifikat",
    ],
    gradient: "from-indigo-400 to-violet-500",
    certified: true,
  },
  {
    id: "facial-anatomy-cadaver",
    title: "Üz Anatomiyası: Cəsəd Masterclassı",
    trainerId: "dr-yuki-tanaka",
    trainerName: "Dr. Yuki Tanaka",
    category: "Anatomiya & Təhlükəsizlik",
    level: "Ekspert",
    duration: "2 Gün",
    format: "Üz-üzə",
    location: "Tokyo, Yaponiya",
    price: 3200,
    currency: "AZN",
    enrolled: 8,
    maxSeats: 12,
    nextDate: "3–4 Sentyabr, 2026",
    description:
      "Estetik tibbdə mövcud olan ən qabaqcıl üz anatomiyası təlimi. Dr. Yuki Tanaka'nın rəhbərliyi altında tam iki gün cəsəd diseksiyası — təhlükəsiz estetik praktika üçün kritik anatomik strukturları tədqiq edir.",
    highlights: [
      "Tam cəsəd üz diseksiyası",
      "Damar anatomiyası & təhlükəli zona xəritəsi",
      "Sinir identifikasiyası & qorunması",
      "Toxuma müstəvisi naviqasiyası",
      "Yalnız 12 iştirakçı ilə məhdud",
    ],
    gradient: "from-rose-400 to-orange-500",
    certified: true,
  },
  {
    id: "chemical-peel-certification",
    title: "Kimyəvi Peelinq Mütəxəssis Proqramı",
    trainerId: "dr-pierre-dubois",
    trainerName: "Dr. Pierre Dubois",
    category: "Dəri Müalicələri",
    level: "Orta",
    duration: "2 Gün",
    format: "Hibrid",
    location: "Paris, Fransa",
    price: 1100,
    currency: "AZN",
    enrolled: 22,
    maxSeats: 28,
    nextDate: "18–19 Avqust, 2026",
    description:
      "Səthi peelinqdən dərin TCA peelinqinə qədər kimyəvi peelinqin elmi və sənətini əhatə edən hərtərəfli sertifikat — dəri tipinə, problemə və istənilən nəticəyə görə protokolların fərdiləşdirilməsinə vurğu.",
    highlights: [
      "Peelinq kimyası & təsir mexanizmi",
      "Pasiyent seçimi & müalicə öncəsi protokollar",
      "Səthi, orta & dərin peelinq texnikaları",
      "Müalicə sonrası baxım & dəri bakımı",
      "5 peelinq formulunda praktiki iş",
    ],
    gradient: "from-teal-400 to-emerald-500",
    certified: true,
  },
  {
    id: "hifu-certification",
    title: "HIFU & Ultrasəs Qaldırma Sertifikatı",
    trainerId: "dr-rafael-costa",
    trainerName: "Dr. Rafael Costa",
    category: "Cərrahiyyəsiz",
    level: "Orta",
    duration: "1 Gün",
    format: "Üz-üzə",
    location: "Dubai, BƏƏ",
    price: 850,
    currency: "AZN",
    enrolled: 16,
    maxSeats: 25,
    nextDate: "3 Avqust, 2026",
    description:
      "Optimal qaldırma nəticələri üçün kartric seçimi, enerji parametrləri və müalicə zonası xəritələnməsini əhatə edərək üz və bədən üçün HIFU texnikalarını mənimsəyin.",
    highlights: [
      "HIFU fizikası & bioloji təsirlər",
      "Üz, boyun & bədən müalicə protokolları",
      "Kartric seçimi & enerji optimallaşdırması",
      "Digər modalitlərlə kombinasiya",
      "Praktiki sertifikat",
    ],
    gradient: "from-amber-400 to-orange-500",
    certified: true,
  },
  {
    id: "skin-health-program",
    title: "Dəri Sağlamlığı & Regenerasiya Proqramı",
    trainerId: "dr-pierre-dubois",
    trainerName: "Dr. Pierre Dubois",
    category: "Dəri Müalicələri",
    level: "Başlanğıc",
    duration: "3 Gün",
    format: "Hibrid",
    location: "Paris, Fransa",
    price: 1400,
    currency: "AZN",
    enrolled: 25,
    maxSeats: 35,
    nextDate: "15–17 Sentyabr, 2026",
    description:
      "Hərtərəfli dəri sağlamlığı praktikası qurmaq istəyən mütəxəssislər üçün üç günlük əsas proqram — dəri biologiyası, analiz, ingrediyent elmi və müalicə protokollarını əhatə edir.",
    highlights: [
      "Dəri biologiyası & mikrobiom",
      "Peşəkar dəri analizi texnikaları",
      "Kosmesevtik ingrediyent elmi",
      "Müalicə planlaması & pasiyent yolu",
      "Klinika biznesinin əsasları",
    ],
    gradient: "from-cyan-400 to-teal-500",
    certified: false,
  },
];

// ─────────────────────────────────────────────
// RƏYLƏR
// ─────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sophia Laurent",
    initials: "SL",
    role: "Pasiyent — Botoks & Fillerlər",
    rating: 5,
    text: "Üç başqa klinikaya getdikdən sonra Luminae tamamilə fərqli bir təcrübə oldu. Dr. Chen istədiklərimi tam başa düşdü və nəticələr heç xəyalımda belə gözlədiyimdən yaxşı idi. Təbii, zərif və mükəmməl.",
    gradient: "from-rose-400 to-pink-500",
    type: "clinic",
  },
  {
    id: "t2",
    name: "Dr. Maria Santos",
    initials: "MS",
    role: "Məzun — Botoks Masterclassı",
    rating: 5,
    text: "Dr. Wilson'ın masterclassı praktikamı tamamilə dəyişdirdi. Anatomik dərinlik və praktiki təcrübə 8 illik praktika ərzindəki hər hansı bir tədrimdən fərqli idi. Hər qəpiyinə dəydi.",
    gradient: "from-violet-400 to-purple-500",
    type: "academy",
  },
  {
    id: "t3",
    name: "James Thornton",
    initials: "JT",
    role: "Pasiyent — Lazer Yeniləmə",
    rating: 5,
    text: "Komandanın konsultasiyadan sonrakı qayğıya qədər peşəkarlığı istisna idi. Dərim 10 il cavan görünür və nəticələr mükəmməl qaldı. Luminae başqa bir liqadadır.",
    gradient: "from-sky-400 to-blue-500",
    type: "clinic",
  },
  {
    id: "t4",
    name: "Dr. Aisha Khalil",
    initials: "AK",
    role: "Məzun — Üz Anatomiyası Cəsəd Masterclassı",
    rating: 5,
    text: "Dr. Tanaka ilə cəsəd masterclassı karyeramdakı ən təsirli tədris oldu. Üz anatomiyası anlayışım tamamilə dəyişdi. Praktikamda özümü çox daha inamlı hiss edirəm.",
    gradient: "from-teal-400 to-emerald-500",
    type: "academy",
  },
  {
    id: "t5",
    name: "Charlotte Beaumont",
    initials: "CB",
    role: "Pasiyent — HIFU & Fillerlər",
    rating: 5,
    text: "Cərrahiyyəsiz müalicələr barədə narahat idim, lakin Luminae komandası məni tam rahat hiss etdirdi. HIFU və fillerlərin kombinasiyası heç bir dayanma vaxtı olmadan inanılmaz nəticələr verdi.",
    gradient: "from-amber-400 to-orange-500",
    type: "clinic",
  },
  {
    id: "t6",
    name: "Dr. Luca Ferretti",
    initials: "LF",
    role: "Məzun — Lazer Masterclassı",
    rating: 5,
    text: "Dr. Costa'nın tədris üslubu olduqca əla. Mürəkkəb anlayışlar onun metodologiyası ilə sezgisel hala gəlir. Sertifikatı tamamladıqdan 6 ay sonra lazer gəlirim iki dəfə artdı.",
    gradient: "from-indigo-400 to-violet-500",
    type: "academy",
  },
];

// ─────────────────────────────────────────────
// STATİSTİKALAR
// ─────────────────────────────────────────────

export const stats = [
  { value: "2.800+", label: "Məmnun Pasiyent", icon: "♡" },
  { value: "28+", label: "Ekspert Mütəxəssis", icon: "◈" },
  { value: "3.500+", label: "Hazırlanmış Professional", icon: "✦" },
  { value: "10 İl", label: "Klinik Mükəmməllik", icon: "◎" },
];

// ─────────────────────────────────────────────
// KÖMƏKÇI FUNKSİYALAR
// ─────────────────────────────────────────────

export function getProgramsByTrainer(trainerId: string): Program[] {
  return programs.filter((p) => p.trainerId === trainerId);
}

export function getTrainerById(id: string): Trainer | undefined {
  return trainers.find((t) => t.id === id);
}

export function getDoctorById(id: string): Doctor | undefined {
  return doctors.find((d) => d.id === id);
}

export function getProgramById(id: string): Program | undefined {
  return programs.find((p) => p.id === id);
}

export const programCategories = [
  "Hamısı",
  "İnyeksiyalar",
  "Lazer",
  "Anatomiya & Təhlükəsizlik",
  "Dəri Müalicələri",
  "Cərrahiyyəsiz",
];

export const doctorSpecialties = [
  "Hamısı",
  "Estetik Tibb",
  "Lazer Tibbi",
  "Regenerativ Tibb",
  "Üz Estetikası",
  "Bədən Estetikası",
  "Dermatoloji",
];

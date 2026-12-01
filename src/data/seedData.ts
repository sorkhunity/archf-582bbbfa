import { DesignStyle, MaterialOption, PricingPlan, ProjectData, FamilyPulseData } from '../types';

export const INITIAL_FAMILY_PULSE: FamilyPulseData = {
  modernVsTraditional: 75,
  minimalVsCozy: 60,
  colorVibe: 'warm',
  budgetToman: 500000000, // 500 million Toman
  familyMembersCount: 4,
  priorities: ['نورپردازی گرم', 'فضای نشیمن صمیمی', 'چوب طبیعی', 'کابینت مدرن']
};

export const MOCK_STYLES: DesignStyle[] = [
  {
    id: 'modern-iranian',
    name: 'مدرن ایرانی (تلفیق گرم)',
    subtitle: 'ترکیب معماری معاصر با المان‌های سنتی گرم',
    description: 'استفاده از آجر دکوراتیو، چوب گردو، نورهای مخفی ملایم و فرش‌های مینیمال ایرانی که فضایی اصیل و در عین حال کاملا مدرن می‌آفریند.',
    image: '/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg',
    matchScore: 94,
    estimatedCostPerSqm: 4200000,
    keyMaterials: ['چوب گردو', 'آجر سفالی دست‌ساز', 'کتان طبیعی', 'سنگ تراورتن'],
    colorPalette: ['#F4EDE2', '#D4A373', '#2C3E35', '#A98467', '#6B705C']
  },
  {
    id: 'scandi-minimal',
    name: 'اسکاندیناوی مینیمال',
    subtitle: 'ساده، روشن، کاربردی و آرامش‌بخش',
    description: 'تمرکز بر حداکثر استفاده از نور طبیعی، رنگ‌های روشن و خنثی، خطوط ساده و مبلمان ارگونومیک چوبی.',
    image: '/__l5e/assets-v1/99b3bd2c-5232-42e4-9bee-e40f1a11d992/prototype-real-estate.jpg',
    matchScore: 88,
    estimatedCostPerSqm: 3800000,
    keyMaterials: ['چوب روس', 'رنگ سفید مات', 'پشم طبیعی', 'شیشه سکوریت'],
    colorPalette: ['#FAEDCD', '#CCD5AE', '#E9EDC9', '#D4A373', '#2C3E35']
  },
  {
    id: 'warm-contemporary',
    name: 'معاصر گرم (Warm Contemporary)',
    subtitle: 'لوکس، دنج و بافت‌محور با رنگ‌های خاکی',
    description: 'پالت رنگی گرم خاک و سفال، بافت‌های مخمل و لینن، سطوح بتنی ملایم و جزئیات فلزی مات برنزی.',
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    matchScore: 91,
    estimatedCostPerSqm: 4900000,
    keyMaterials: ['میکروسمنت گرم', 'چوب بلوط', 'مخمل دودی', 'برنز مات'],
    colorPalette: ['#DCD7C9', '#A27B5C', '#3F4E4F', '#2C3E35', '#2C2C2C']
  }
];

export const MOCK_MATERIALS: MaterialOption[] = [
  { id: 'm1', category: 'flooring', name: 'پارکت لمینیت چوب بلوط', priceDeltaPerSqm: 0, colorHex: '#C59B67' },
  { id: 'm2', category: 'flooring', name: 'سرامیک اسلب طرح سنگ طوسی', priceDeltaPerSqm: -350000, colorHex: '#9E9E9E' },
  { id: 'm3', category: 'wall', name: 'رنگ آکریلیک نسکافه‌ای گرم', priceDeltaPerSqm: 0, colorHex: '#D8C3A5' },
  { id: 'm4', category: 'wall', name: 'آجر دکوراتیو سنتی نسوز', priceDeltaPerSqm: 450000, colorHex: '#BA6B57' },
  { id: 'm5', category: 'cabinet', name: 'هایگلاس مات طرح چوب و سفید', priceDeltaPerSqm: 0, colorHex: '#EAE0D5' },
  { id: 'm6', category: 'cabinet', name: 'چوب طبیعی راش رنگ‌شده', priceDeltaPerSqm: 1200000, colorHex: '#8C6239' }
];

export const INITIAL_PROJECTS: ProjectData[] = [
  {
    id: 'p-sara-1',
    title: 'بازسازی آپارتمان ۱۲۰ متری نیاوران',
    persona: 'sara',
    clientName: 'سارا رضایی',
    propertyType: 'apartment',
    areaSqm: 120,
    budgetToman: 500000000,
    selectedStyleId: 'modern-iranian',
    floorPlanName: 'niavaran_plan_120sqm.dwg',
    spacePhotoUrl: '/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg',
    createdAt: '1402/11/12'
  },
  {
    id: 'p-arash-1',
    title: 'طراحی داخلی ویلای لواسان',
    persona: 'arash',
    clientName: 'مهندس آرش نیازی (کارفرما: شرکت ساختمانی کیان)',
    propertyType: 'villa',
    areaSqm: 280,
    budgetToman: 1800000000,
    selectedStyleId: 'warm-contemporary',
    floorPlanName: 'lavasan_villa_280.pdf',
    spacePhotoUrl: '/__l5e/assets-v1/99b3bd2c-5232-42e4-9bee-e40f1a11d992/prototype-real-estate.jpg',
    createdAt: '1402/11/15'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'پلن رایگان (شروع سریع)',
    priceMonthly: '۰ تومان',
    priceValue: 0,
    description: 'مناسب برای تست سریع هوش مصنوعی و ایده‌پردازی اولیه',
    features: [
      '۱ پروژه فعال همزمان',
      '۲ رندر آزمایشی با هوش مصنوعی',
      'دسترسی به ۳ سبک پایه',
      'محاسبه تقریبی بودجه'
    ],
    ctaText: 'شروع رایگان'
  },
  {
    id: 'pro',
    name: 'پلن حرفه‌ای (آرش)',
    priceMonthly: '۲۹۹,۰۰۰ تومان',
    priceValue: 299000,
    description: 'مخصوص طراحان داخلی مستقل و کارفرمایان خوش‌سلیقه',
    features: [
      '۳ پروژه همزمان فعال',
      'رندرهای نامحدود ۱۰ دقیقه‌ای',
      'تغییر آنی متریال و پالت رنگی',
      'خروجی فایل باکیفیت 4K',
      'پشتیبانی اولویت‌دار'
    ],
    popular: true,
    ctaText: 'انتخاب پلن حرفه‌ای'
  },
  {
    id: 'enterprise',
    name: 'پلن ویژه و سازمانی (کامران)',
    priceMonthly: '۲,۹۹۰,۰۰۰ تومان',
    priceValue: 2990000,
    description: 'برای سازندگان مسکن، استیجینگ مجازی واحدها و انبوه‌سازان',
    features: [
      'پروژه‌های نامحدود همزمان',
      'پنل تیمی و مدیریت چند کاربر',
      'استیجینگ مجازی کامل واحدها',
      'تحلیل عمیق مالی و ریزمتره مصالح',
      'مدیر حساب اختصاصی و آموزش تیم'
    ],
    ctaText: 'تماس با بخش سازمانی'
  }
];

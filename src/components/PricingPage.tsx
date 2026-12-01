import React, { useState } from 'react';
import { Check, Sparkles, Shield, Zap, HelpCircle, ArrowRight } from 'lucide-react';

interface PricingPageProps {
  onNavigate: (route: string) => void;
  showToast: (msg: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate, showToast }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: 'starter',
      name: 'پلن خانواده (Starter)',
      tagline: 'مناسب بازسازی تک‌فضا یا آپارتمان کوچک',
      priceMonthly: '۴۹۰,۰۰۰',
      priceYearly: '۳۹۰,۰۰۰',
      description: 'برای زوج‌ها و خانواده‌هایی که می‌خواهند بدون دعوا سلیقه و بودجه را هماهنگ کنند.',
      features: [
        '۵ رندر هوش مصنوعی با کیفیت ۴K',
        'تست همگام‌سازی سلیقه خانواده (Pulse)',
        'محاسبه دقیق متریال بازار ایران',
        'پشتیبانی ایمیلی و چت آنلاین'
      ],
      highlighted: false,
      cta: 'انتخاب پلن خانواده'
    },
    {
      id: 'pro',
      name: 'پلن حرفه‌ای طراحان و سازندگان (Pro)',
      tagline: 'محبوب طراحان مستقل و سازندگان مسکن',
      priceMonthly: '۱,۴۹۰,۰۰۰',
      priceYearly: '۱,۱۹۰,۰۰۰',
      description: 'برای آرش‌ها و کامران‌ها که نیاز به مقایسه همزمان ۳ سبک و تخمین قیمت دقیق دارند.',
      features: [
        'رندرهای نامحدود با استایل‌های اختصاصی',
        'مقایسه همزمان ۳ سبک (مدرن، کلاسیک، مینیمال)',
        'خروجی PDF کامل متریال و لیست خرید بازار',
        'استیجینگ مجازی عکس‌های خام فضا',
        'مدیریت همزمان ۵ پروژه فعال'
      ],
      highlighted: true,
      cta: 'شروع دوره آزمایشی حرفه‌ای'
    },
    {
      id: 'enterprise',
      name: 'پروژه‌های بزرگ و سازمانی (Enterprise)',
      tagline: 'برای مجتمع‌های مسکونی و شرکت‌های معماری',
      priceMonthly: '۴,۹۰۰,۰۰۰',
      priceYearly: '۳,۹۰۰,۰۰۰',
      description: 'راهکار جامع برای پروژه‌های انبوه، برج‌سازان و استودیوهای بزرگ طراحی داخلی.',
      features: [
        'دسترسی API اختصاصی هوش مصنوعی آرک‌فلو',
        'آموزش اختصاصی تیم و مدیر پروژه اختصاصی',
        'پشتیبانی تلفنی ۲۴/۷ و SLA تضمینی',
        'امکان شخصی‌سازی متریال و قیمت‌های بازار'
      ],
      highlighted: false,
      cta: 'تماس با واحد فروش سازمانی'
    }
  ];

  const faqs = [
    {
      q: 'آیا قیمت‌های متریال بر اساس بازار روز ایران به‌روزرسانی می‌شود؟',
      a: 'بله! ربات‌های هوش مصنوعی آرک‌فلو به صورت هفتگی قیمت‌گذاری سنگ، چوب، رنگ، سرامیک و کابینت را از بازار تهران و شهرهای بزرگ استعلام می‌کنند.'
    },
    {
      q: 'چگونه رندر هوش مصنوعی در ۱۲ دقیقه آماده می‌شود؟',
      a: 'با آپلود عکس خام یا پلان دو بعدی، موتور پردازش ابری آرک‌فلو طرح را با توجه به پروفایل خانواده شما بازآفرینی می‌کند.'
    },
    {
      q: 'آیا می‌توانم اشتراک خود را تغییر دهم؟',
      a: 'بله، در هر لحظه می‌توانید از بخش حساب کاربری پلن خود را ارتقا داده یا به حالت قبل بازگردید.'
    }
  ];

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    showToast?.(`شما ${planName} را انتخاب کردید. در حال انتقال به درگاه امن پرداخت...`);
    setTimeout(() => {
      onNavigate?.('dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F4EDE2] text-[#2C3E35] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4A373]/20 text-[#2C3E35] text-xs font-bold border border-[#D4A373]/40">
            <Sparkles className="w-4 h-4 text-[#D4A373]" />
            <span>تعرفه‌های شفاف و اقتصادی برای تمام نیازها</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#2C3E35]">
            سرمایه‌گذاری هوشمند در طراحی خانه رویایی
          </h1>
          <p className="text-base sm:text-lg text-[#2C3E35]/80 leading-relaxed">
            از بازسازی تک اتاق خواب تا مدیریت پروژه‌های ساختمانی بزرگ؛ پلن مناسب خود را انتخاب کنید و در زمان و هزینه صرفه‌جویی کنید.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="pt-6 flex items-center justify-center gap-4">
            <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-[#2C3E35]' : 'text-[#2C3E35]/60'}`}>
              ماهانه
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="w-14 h-8 rounded-full bg-[#2C3E35] relative p-1 transition-colors focus:outline-none shadow-inner"
            >
              <div
                className={`w-6 h-6 rounded-full bg-[#D4A373] shadow-md transition-transform ${
                  billingCycle === 'yearly' ? 'translate-x-0' : '-translate-x-6'
                }`}
              ></div>
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-bold ${billingCycle === 'yearly' ? 'text-[#2C3E35]' : 'text-[#2C3E35]/60'}`}>
                سالانه
              </span>
              <span className="bg-[#D4A373] text-[#2C3E35] text-xs font-extrabold px-2 py-0.5 rounded-full shadow-sm animate-pulse">
                ۲۰٪ تخفیف
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all relative ${
                plan.highlighted
                  ? 'bg-[#2C3E35] text-[#F4EDE2] shadow-2xl border-2 border-[#D4A373] scale-105 z-10'
                  : 'bg-white/80 backdrop-blur-md text-[#2C3E35] shadow-lg border border-[#D4A373]/30 hover:border-[#D4A373]'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 start-1/2 -translate-x-1/2 bg-[#D4A373] text-[#2C3E35] text-xs font-black px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider">
                  پیشنهاد ویژه طراحان
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className={`text-xl font-bold ${plan.highlighted ? 'text-[#F4EDE2]' : 'text-[#2C3E35]'}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-xs mt-1 ${plan.highlighted ? 'text-[#D4A373]' : 'text-[#2C3E35]/70'}`}>
                    {plan.tagline}
                  </p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-black">
                    {billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly}
                  </span>
                  <span className={`text-xs font-medium ${plan.highlighted ? 'text-[#F4EDE2]/80' : 'text-[#2C3E35]/70'}`}>
                    تومان / {billingCycle === 'yearly' ? 'ماهانه (پرداخت سالانه)' : 'ماهانه'}
                  </span>
                </div>

                <p className={`text-sm leading-relaxed ${plan.highlighted ? 'text-[#F4EDE2]/90' : 'text-[#2C3E35]/80'}`}>
                  {plan.description}
                </p>

                <div className="space-y-3 pt-4 border-t border-current/10">
                  <span className={`text-xs font-bold uppercase tracking-wider ${plan.highlighted ? 'text-[#D4A373]' : 'text-[#2C3E35]/70'}`}>
                    امکانات کلیدی:
                  </span>
                  <ul className="space-y-2.5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.highlighted ? 'bg-[#D4A373] text-[#2C3E35]' : 'bg-[#2C3E35]/10 text-[#2C3E35]'
                        }`}>
                          <Check className="w-3.5 h-3.5 font-bold" />
                        </div>
                        <span className={plan.highlighted ? 'text-[#F4EDE2]/95' : 'text-[#2C3E35]/9ొ'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`w-full py-3.5 px-6 rounded-2xl font-bold transition-all shadow-md flex items-center justify-center gap-2 text-sm ${
                    plan.highlighted
                      ? 'bg-[#D4A373] hover:bg-[#c29163] text-[#2C3E35]'
                      : 'bg-[#2C3E35] hover:bg-[#1e2a24] text-[#F4EDE2]'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto space-y-8 pt-12 border-t border-[#D4A373]/30">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-extrabold text-[#2C3E35]">سوالات متداول درباره تعرفه‌ها</h2>
            <p className="text-sm text-[#2C3E35]/70">پاسخ به رایج‌ترین پرسش‌های کاربران آرک‌فلو</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-[#D4A373]/30 shadow-sm space-y-2">
                <h3 className="font-bold text-[#2C3E35] flex items-center gap-2 text-base">
                  <HelpCircle className="w-5 h-5 text-[#D4A373] shrink-0" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-sm text-[#2C3E35]/80 leading-relaxed ps-7">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-[#2C3E35] text-[#F4EDE2] rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-[#D4A373]/40">
          <div className="space-y-3 text-center md:text-start">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#D4A373]/20 text-[#D4A373] border border-[#D4A373]/40">
              ضمانت بازگشت وجه ۷ روزه
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F4EDE2]">
              آماده تحول در بازسازی منزل یا پروژه بعدی هستید؟
            </h3>
            <p className="text-sm text-[#F4EDE2]/80 max-w-xl">
              همین الان تست همگام‌سازی خانواده را انجام دهید و اولین رندر رایگان خود را در ۱۲ دقیقه دریافت کنید.
            </p>
          </div>
          <button
            onClick={() => onNavigate?.('family')}
            className="bg-[#D4A373] hover:bg-[#c29163] text-[#2C3E35] font-extrabold px-8 py-4 rounded-2xl shadow-lg transition-all shrink-0 flex items-center gap-2 text-base"
          >
            <Sparkles className="w-5 h-5" />
            <span>شروع تست خانواده (رایگان)</span>
          </button>
        </div>

      </div>
    </div>
  );
};

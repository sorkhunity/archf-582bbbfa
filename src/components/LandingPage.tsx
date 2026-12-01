import React from 'react';
import { Sparkles, ArrowLeft, Users, Zap, ShieldCheck, CheckCircle2, Home, Compass, Sliders, Layers, DollarSign } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (route: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-dvh bg-[#F4EDE2] text-[#2C3E35]">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2C3E35]/5 border border-[#2C3E35]/10 text-xs font-medium text-[#2C3E35]">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>هوش مصنوعی پیشرفته طراحی داخلی متناسب با بازار ایران</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2]">
              طراحی داخلی و بازسازی منزل <span className="text-[#D4A373]">در کمتر از ۱۰ دقیقه</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-[#2C3E35]/80 leading-relaxed font-normal">
              پلتفرم هوش مصنوعی <strong className="text-[#2C3E35]">آرک‌فلو (Archflow)</strong> با تحلیل سلیقه اعضای خانواده، پالت‌های رنگی و بودجه ریالی دقیق، رندرهای سه‌بعدی بی‌نقص تولید می‌کند. اختلاف سلیقه را حل کنید و قبل از خرید متریال، نتیجه را ببینید.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={() => onNavigate?.('family')}
                className="inline-flex items-center justify-center gap-3 bg-[#D4A373] hover:bg-[#c39265] text-[#2C3E35] font-bold px-8 py-4 rounded-2xl shadow-lg transition-all transform hover:-translate-y-0.5 text-base"
              >
                <span>شروع رایگان با سلیقه‌سنج خانواده</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => onNavigate?.('dashboard')}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-white/80 text-[#2C3E35] font-semibold px-6 py-4 rounded-2xl border border-[#2C3E35]/15 transition-all text-base"
              >
                <span>مشاهده نمونه رندرهای سه‌بعدی</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#2C3E35]/10">
              <div>
                <p className="text-3xl font-black text-[#2C3E35]">۱۰ دقیقه</p>
                <p className="text-xs text-[#2C3E35]/70 mt-1">میانگین زمان تولید رندر</p>
              </div>
              <div>
                <p className="text-3xl font-black text-[#2C3E35]">۵۰۰M+ تومان</p>
                <p className="text-xs text-[#2C3E35]/70 mt-1">مدیریت هوشمند بودجه</p>
              </div>
              <div>
                <p className="text-3xl font-black text-[#2C3E35]">۱۰۰٪</p>
                <p className="text-xs text-[#2C3E35]/70 mt-1">سازگار با مصالح بازار ایران</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              <img
                src="/__l5e/assets-v1/99b3bd2c-5232-42e4-9bee-e40f1a11d992/prototype-real-estate.jpg"
                alt="رندر داخلی آپارتمان مدرن توسط آرک‌فلو"
                className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E35]/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <div className="inline-block px-3 py-1 bg-[#D4A373] text-[#2C3E35] text-xs font-bold rounded-lg mb-2 w-max">
                  پروژه نمونه سارا (آپارتمان ۱۲۰ متری)
                </div>
                <h3 className="text-lg font-bold">سبک مدرن ایرانی با ترکیب چوب و بتن</h3>
                <p className="text-xs text-white/80 mt-1">بودجه مصرفی: ۴۸۵ میلیون تومان • تطابق سلیقه: ۹۴٪</p>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -start-6 bg-white p-4 rounded-2xl shadow-xl border border-[#2C3E35]/10 flex items-center gap-3 animate-bounce duration-1000">
              <div className="w-10 h-10 rounded-xl bg-[#2C3E35] text-[#D4A373] flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#2C3E35]">تحلیل سلیقه خانواده</p>
                <p className="text-[11px] text-[#2C3E35]/70">بدون اختلاف نظر در طراحی</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personas Section */}
      <section className="py-20 bg-white border-y border-[#2C3E35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-black text-[#2C3E35] mb-4">آرک‌فلو برای چه کسانی ساخته شده است؟</h2>
            <p className="text-base text-[#2C3E35]/80">
              فرقی نمی‌کند صاحب‌خانه باشید، طراح مستقل یا سازنده مسکن؛ آرک‌فلو ابزار اختصاصی شماست.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sara */}
            <div className="bg-[#F4EDE2] p-8 rounded-3xl border border-[#2C3E35]/10 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#2C3E35] flex items-center justify-center font-bold text-xl">
                👤
              </div>
              <h3 className="text-xl font-bold text-[#2C3E35]">سارا (صاحب‌خانه)</h3>
              <p className="text-sm font-semibold text-[#D4A373]">هدف: هماهنگی سلیقه خانواده</p>
              <p className="text-sm text-[#2C3E35]/80 leading-relaxed">
                مشکل اختلاف سلیقه اعضای خانواده در انتخاب رنگ و دکوراسیون را با پرسشنامه تعاملی حل می‌کند و رندری می‌سازد که همه دوست دارند.
              </p>
              <button
                onClick={() => onNavigate?.('family')}
                className="text-xs font-bold text-[#2C3E35] inline-flex items-center gap-1 hover:text-[#D4A373] pt-2"
              >
                <span>شروع سلیقه‌سنجی خانواده</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Arash */}
            <div className="bg-[#F4EDE2] p-8 rounded-3xl border border-[#2C3E35]/10 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#2C3E35] flex items-center justify-center font-bold text-xl">
                🎨
              </div>
              <h3 className="text-xl font-bold text-[#2C3E35]">آرش (طراح مستقل)</h3>
              <p className="text-sm font-semibold text-[#D4A373]">هدف: سنجش سریع بریف کارفرما</p>
              <p className="text-sm text-[#2C3E35]/80 leading-relaxed">
                از جلسات اولیه طولانی و اصلاحات مکرر رها شوید. بریف کارفرما را در چند دقیقه به ۳ گزینه رندر سه‌بعدی حرفه‌ای تبدیل کنید.
              </p>
              <button
                onClick={() => onNavigate?.('onboarding')}
                className="text-xs font-bold text-[#2C3E35] inline-flex items-center gap-1 hover:text-[#D4A373] pt-2"
              >
                <span>ایجاد پروژه جدید</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Kamran */}
            <div className="bg-[#F4EDE2] p-8 rounded-3xl border border-[#2C3E35]/10 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#D4A373] text-[#2C3E35] flex items-center justify-center font-bold text-xl">
                🏢
              </div>
              <h3 className="text-xl font-bold text-[#2C3E35]">کامران (سازنده مسکن)</h3>
              <p className="text-sm font-semibold text-[#D4A373]">هدف: استیجینگ مجازی واحدها</p>
              <p className="text-sm text-[#2C3E35]/80 leading-relaxed">
                واحدهای در حال ساخت را قبل از تکمیل با چوب، مبلمان و نورپردازی بی‌نقص به خریداران نمایش دهید و سرعت فروش را دوبرابر کنید.
              </p>
              <button
                onClick={() => onNavigate?.('dashboard')}
                className="text-xs font-bold text-[#2C3E35] inline-flex items-center gap-1 hover:text-[#D4A373] pt-2"
              >
                <span>مشاهده داشبورد مقایسه</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-black text-[#2C3E35] mb-4">چرا آرک‌فلو بی‌نظیر است؟</h2>
          <p className="text-base text-[#2C3E35]/80">
            امکانات هوشمندی که فرآیند پیچیده طراحی داخلی را به چند کلیک ساده تبدیل می‌کند.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-[#2C3E35]/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#2C3E35] text-[#D4A373] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-[#2C3E35]">پالس خانواده</h3>
            <p className="text-sm text-[#2C3E35]/70 leading-relaxed">
              ترکیب سلایق مختلف اعضای خانواده در یک امتیاز واحد با وزن‌دهی هوشمند.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#2C3E35]/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#2C3E35] text-[#D4A373] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-[#2C3E35]">آپلود پلان و عکس</h3>
            <p className="text-sm text-[#2C3E35]/70 leading-relaxed">
              بارگذاری نقشه‌ی دو‌بعدی و عکس فضای فعلی برای درک دقیق ابعاد و نورگیر.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#2C3E35]/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#2C3E35] text-[#D4A373] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-[#2C3E35]">مقایسه سبک‌ها</h3>
            <p className="text-sm text-[#2C3E35]/70 leading-relaxed">
              تولید ۳ سبک طراحی با قابلیت تغییر آنی متریال، رنگ و به‌روزرسانی بودجه ریالی.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#2C3E35]/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#2C3E35] text-[#D4A373] flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-[#2C3E35]">مدیریت بودجه ریالی</h3>
            <p className="text-sm text-[#2C3E35]/70 leading-relaxed">
              محاسبه قیمت تمام‌شده مصالح و مبلمان بر اساس قیمت روز بازار ایران.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="bg-[#2C3E35] text-[#F4EDE2] py-20 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-black">آماده‌اید منزل رویایی‌تان را بدون استرس بسازید؟</h2>
          <p className="text-base sm:text-lg text-[#F4EDE2]/80 max-w-2xl mx-auto">
            همین حالا سلیقه‌سنج خانواده را امتحان کنید و اولین رندر سه‌بعدی هوشمند خود را رایگان دریافت کنید.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate?.('family')}
              className="bg-[#D4A373] hover:bg-[#c39265] text-[#2C3E35] font-bold px-8 py-4 rounded-2xl shadow-lg transition-all"
            >
              شروع رایگان سلیقه‌سنج
            </button>
            <button
              onClick={() => onNavigate?.('pricing')}
              className="bg-transparent hover:bg-white/10 text-white border border-[#D4A373] font-semibold px-8 py-4 rounded-2xl transition-all"
            >
              مشاهده پلن‌های حرفه‌ای
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

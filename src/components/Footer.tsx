import React from 'react';
import { Sparkles, Heart, Shield, Award, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C3E35] text-[#F4EDE2] pt-16 pb-12 border-t border-[#D4A373]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#F4EDE2]/10">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D4A373] flex items-center justify-center text-[#2C3E35] font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-[#F4EDE2]">آرک‌فلو</span>
            </div>
            <p className="text-sm text-[#F4EDE2]/80 leading-relaxed">
              پلتفرم هوش مصنوعی آرک‌فلو (Archflow) برای ساده‌سازی طراحی داخلی و بازسازی منزل با تحلیل سلیقه و بودجه خانواده‌ها در بازار ایران.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D4A373]">
              <Shield className="w-4 h-4" />
              <span>دارای استاندارد امنیت اطلاعات معماری</span>
            </div>
          </div>

          {/* Personas */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#D4A373] text-base">کاربران و پرسوناها</h4>
            <ul className="space-y-2 text-sm text-[#F4EDE2]/80">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4A373]"></span>
                <span>سارا (صاحب‌خانه): هماهنگی سلیقه خانواده</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4A373]"></span>
                <span>آرش (طراح مستقل): سنجش سریع بریف</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4A373]"></span>
                <span>کامران (سازنده مسکن): استیجینگ مجازی</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#D4A373] text-base">دسترسی سریع</h4>
            <ul className="space-y-2 text-sm text-[#F4EDE2]/80">
              <li><a href="#/landing" className="hover:text-[#D4A373] transition-colors">صفحه اصلی</a></li>
              <li><a href="#/family" className="hover:text-[#D4A373] transition-colors">پروفایل خانواده (Pulse)</a></li>
              <li><a href="#/onboarding" className="hover:text-[#D4A373] transition-colors">آپلود پلان و عکس</a></li>
              <li><a href="#/dashboard" className="hover:text-[#D4A373] transition-colors">داشبورد مقایسه سبک‌ها</a></li>
              <li><a href="#/pricing" className="hover:text-[#D4A373] transition-colors">پلن‌های قیمت‌گذاری</a></li>
            </ul>
          </div>

          {/* Contact & Trust */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#D4A373] text-base">پشتیبانی و تماس</h4>
            <p className="text-sm text-[#F4EDE2]/80">تهران، ونک، برج فناوری آرک‌فلو</p>
            <div className="flex items-center gap-2 text-sm text-[#F4EDE2]/80">
              <Phone className="w-4 h-4 text-[#D4A373]" />
              <span dir="ltr">۰۲۱-۸۸۷۷۶۶۵۵</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#F4EDE2]/80">
              <Mail className="w-4 h-4 text-[#D4A373]" />
              <span>support@archflow.ai</span>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-[#D4A373] font-medium border border-[#D4A373]/30">نماد اعتماد الکترونیکی</span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-[#D4A373] font-medium border border-[#D4A373]/30">عضو انجمن هوش مصنوعی</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F4EDE2]/60 gap-4">
          <p>© ۱۴۰۳ پلتفرم هوش مصنوعی آرک‌فلو (Archflow). تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <span>طراحی شده با استاندارد بازار ایران</span>
            <span>حریم خصوصی</span>
            <span>قوانین استفاده</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

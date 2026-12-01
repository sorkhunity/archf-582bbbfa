import React, { useState } from 'react';
import { Sparkles, Heart, Users, DollarSign, Sliders, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { FamilyPulseData } from '../types';
import { INITIAL_FAMILY_PULSE } from '../data/seedData';

interface FamilyPulseProps {
  onComplete: (data: FamilyPulseData) => void;
}

export const FamilyPulse: React.FC<FamilyPulseProps> = ({ onComplete }) => {
  const [pulse, setPulse] = useState<FamilyPulseData>(INITIAL_FAMILY_PULSE);
  const [saved, setSaved] = useState(false);

  const priorityOptions = [
    'نورپردازی گرم',
    'فضای نشیمن صمیمی',
    'چوب طبیعی',
    'کابینت مدرن',
    'فضای بازی کودکان',
    'دیوار سبز / گیاهان',
    'عایق صوتی',
    'سیستم هوشمند'
  ];

  const togglePriority = (item: string) => {
    if (pulse.priorities.includes(item)) {
      setPulse({ ...pulse, priorities: pulse.priorities.filter(p => p !== item) });
    } else {
      setPulse({ ...pulse, priorities: [...pulse.priorities, item] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      onComplete?.(pulse);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-[#D4A373]/20 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4EDE2] text-[#2C3E35] text-xs font-bold border border-[#D4A373]/30">
            <Heart className="w-4 h-4 text-[#D4A373]" />
            <span>پروفایل خانواده (Family Pulse)</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#2C3E35]">هماهنگی سلیقه و بودجه خانواده</h1>
          <p className="text-[#2C3E35]/70 max-w-2xl mx-auto text-sm">
            اختلاف سلیقه اعضای خانواده را با پرسشنامه هوشمند آرک‌فلو به نقطه اشتراک و پالت مشترک تبدیل کنید.
          </p>
        </div>

        {saved ? (
          <div className="py-16 text-center space-y-4 bg-[#F4EDE2]/50 rounded-2xl border border-[#D4A373]/30 animate-fade-in">
            <div className="w-16 h-16 bg-[#2C3E35] text-[#D4A373] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#2C3E35]">سلیقه و بودجه خانواده ثبت شد!</h3>
            <p className="text-sm text-[#2C3E35]/70">در حال انتقال به بخش آپارتمان و طراحی پلان...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-[#F4EDE2]/30 rounded-2xl border border-[#D4A373]/20">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-[#2C3E35] text-sm">مدرن در برابر سنتی</label>
                  <span className="text-xs font-bold px-2.5 py-1 bg-[#2C3E35] text-[#F4EDE2] rounded-lg">
                    {pulse.modernVsTraditional}% مدرن
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={pulse.modernVsTraditional}
                  onChange={(e) => setPulse({ ...pulse, modernVsTraditional: Number(e.target.value) })}
                  className="w-full accent-[#2C3E35] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[#2C3E35]/60">
                  <span>کاملاً سنتی ایرانی</span>
                  <span>معاصر و مینیمال</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-[#2C3E35] text-sm">مینیمال در برابر دنج (Cozy)</label>
                  <span className="text-xs font-bold px-2.5 py-1 bg-[#2C3E35] text-[#F4EDE2] rounded-lg">
                    {pulse.minimalVsCozy}% دنج
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={pulse.minimalVsCozy}
                  onChange={(e) => setPulse({ ...pulse, minimalVsCozy: Number(e.target.value) })}
                  className="w-full accent-[#2C3E35] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[#2C3E35]/60">
                  <span>خلوت و مینیمال</span>
                  <span>گرم و پر از جزئیات</span>
                </div>
              </div>
            </div>

            {/* Color Vibe & Family Size */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="block font-bold text-[#2C3E35] text-sm">حس و حال رنگی ترجیحی</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'warm', label: 'گرم و سفالی (Warm)', desc: 'آجر، چوب و تنالیته نسکافه‌ای' },
                    { id: 'earthy', label: 'خاکی و طبیعی (Earthy)', desc: 'سبز گیاهی، بتن و لینن' },
                    { id: 'neutral', label: 'خنثی و روشن', desc: 'سفید، بژ و طوسی روشن' },
                    { id: 'bold', label: 'پرانرژی و شاخص', desc: 'آنتراکت، برنز و چوب تیره' }
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setPulse({ ...pulse, colorVibe: item.id as any })}
                      className={`p-3.5 rounded-xl text-start border transition-all ${
                        pulse.colorVibe === item.id
                          ? 'border-[#2C3E35] bg-[#2C3E35] text-[#F4EDE2] shadow-sm'
                          : 'border-[#D4A373]/30 bg-[#F4EDE2]/20 text-[#2C3E35] hover:bg-[#F4EDE2]/60'
                      }`}
                    >
                      <div className="font-bold text-sm">{item.label}</div>
                      <div className={`text-xs mt-1 ${pulse.colorVibe === item.id ? 'text-[#F4EDE2]/80' : 'text-[#2C3E35]/60'}`}>
                        {item.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="block font-bold text-[#2C3E35] text-sm">تعداد اعضای خانواده</label>
                  <div className="flex items-center gap-4">
                    <Users className="w-5 h-5 text-[#2C3E35]" />
                    <input
                      type="range"
                      min="1"
                      max="8"
                      value={pulse.familyMembersCount}
                      onChange={(e) => setPulse({ ...pulse, familyMembersCount: Number(e.target.value) })}
                      className="flex-1 accent-[#2C3E35] cursor-pointer"
                    />
                    <span className="font-extrabold text-lg text-[#2C3E35] min-w-[3rem] text-center">
                      {pulse.familyMembersCount} نفر
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block font-bold text-[#2C3E35] text-sm">بودجه کل بازسازی (تومان)</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 start-0 flex items-center ps-4 text-[#2C3E35]/60">
                      <DollarSign className="w-5 h-5 text-[#D4A373]" />
                    </span>
                    <input
                      type="number"
                      step="10000000"
                      value={pulse.budgetToman}
                      onChange={(e) => setPulse({ ...pulse, budgetToman: Number(e.target.value) })}
                      className="w-full ps-12 pe-4 py-3 bg-[#F4EDE2]/30 border border-[#D4A373]/40 rounded-xl font-bold text-[#2C3E35] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]"
                    />
                  </div>
                  <p className="text-xs text-[#2C3E35]/60">
                    معادل {(pulse.budgetToman / 1000000).toLocaleString('fa-IR')} میلیون تومان
                  </p>
                </div>
              </div>
            </div>

            {/* Priorities */}
            <div className="space-y-3">
              <label className="block font-bold text-[#2C3E35] text-sm">اولویت‌های اصلی خانواده (چند مورد را انتخاب کنید)</label>
              <div className="flex flex-wrap gap-2.5">
                {priorityOptions.map((item) => {
                  const isSelected = pulse.priorities.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => togglePriority(item)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                        isSelected
                          ? 'bg-[#2C3E35] text-[#F4EDE2] border-[#2C3E35]'
                          : 'bg-[#F4EDE2]/30 text-[#2C3E35] border-[#D4A373]/30 hover:bg-[#F4EDE2]/60'
                      }`}
                    >
                      {item} {isSelected && '✓'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action */}
            <div className="pt-6 border-t border-[#D4A373]/20 flex justify-end">
              <button
                type="submit"
                className="px-8 py-3.5 bg-[#D4A373] text-[#2C3E35] font-extrabold rounded-xl hover:bg-[#2C3E35] hover:text-[#F4EDE2] transition-colors shadow-sm flex items-center gap-2"
              >
                <span>ذخیره پروفایل و ورود به پروژه</span>
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

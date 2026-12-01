import React, { useState } from 'react';
import { Sparkles, Heart, Users, DollarSign, Sliders, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { FamilyPulseData } from '../types';
import { INITIAL_FAMILY_PULSE } from '../data/seedData';

interface FamilyPulseProps {
  initialData?: FamilyPulseData;
  onSave: (data: FamilyPulseData) => void;
  onNavigate?: (route: string) => void;
}

export const FamilyPulse: React.FC<FamilyPulseProps> = ({ initialData, onSave, onNavigate }) => {
  const [pulse, setPulse] = useState<FamilyPulseData>(initialData || INITIAL_FAMILY_PULSE);
  const [saved, setSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [budgetError, setBudgetError] = useState<string | null>(null);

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

  const handleBudgetChange = (val: number) => {
    if (val < 100 || val > 500000) {
      setBudgetError('مبلغ بودجه باید بین ۱۰۰ تا ۵۰۰,۰۰۰ میلیون تومان باشد.');
    } else {
      setBudgetError(null);
    }
    setPulse({ ...pulse, budgetToman: val });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pulse.budgetToman < 100 || pulse.budgetToman > 500000) {
      setBudgetError('لطفاً بودجه معتبری بین ۱۰۰ تا ۵۰۰,۰۰۰ میلیون تومان وارد کنید.');
      return;
    }
    setIsSubmitting(true);
    setSaved(true);
    setTimeout(() => {
      onSave?.(pulse);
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
                  <label htmlFor="modern-slider" className="font-bold text-[#2C3E35] text-sm">مدرن در برابر سنتی</label>
                  <span className="text-xs font-bold px-2.5 py-1 bg-[#2C3E35] text-[#F4EDE2] rounded-lg">
                    {pulse.modernVsTraditional}% مدرن
                  </span>
                </div>
                <input
                  id="modern-slider"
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
                  <label htmlFor="cozy-slider" className="font-bold text-[#2C3E35] text-sm">مینیمال در برابر دنج (Cozy)</label>
                  <span className="text-xs font-bold px-2.5 py-1 bg-[#2C3E35] text-[#F4EDE2] rounded-lg">
                    {pulse.minimalVsCozy}% دنج
                  </span>
                </div>
                <input
                  id="cozy-slider"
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
                <span className="block font-bold text-[#2C3E35] text-sm">حس و حال رنگی ترجیحی</span>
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
                  <label htmlFor="members-slider" className="block font-bold text-[#2C3E35] text-sm">تعداد اعضای خانواده</label>
                  <div className="flex items-center gap-4">
                    <Users className="w-5 h-5 text-[#2C3E35]" />
                    <input
                      id="members-slider"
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
                  <label htmlFor="budget-input" className="block font-bold text-[#2C3E35] text-sm">بودجه تخمینی بازسازی (میلیون تومان)</label>
                  <div className="relative flex items-center">
                    <DollarSign className="absolute right-3.5 w-5 h-5 text-[#D4A373]" />
                    <input
                      id="budget-input"
                      type="number"
                      min={100}
                      max={500000}
                      step={50}
                      value={pulse.budgetToman}
                      onChange={(e) => handleBudgetChange(Number(e.target.value))}
                      className={`w-full ps-11 pe-4 py-3 rounded-xl border bg-white text-[#2C3E35] font-bold focus:outline-none focus:ring-2 focus:ring-[#D4A373] ${
                        budgetError ? 'border-red-500' : 'border-[#D4A373]/40'
                      }`}
                      placeholder="مثلاً ۲۵۰۰ میلیون تومان"
                    />
                  </div>
                  {budgetError ? (
                    <p className="text-xs text-red-600 font-medium">{budgetError}</p>
                  ) : (
                    <p className="text-xs text-[#2C3E35]/60">محدوده مجاز بین ۱۰۰ تا ۵۰۰,۰۰۰ میلیون تومان</p>
                  )}
                </div>
              </div>
            </div>

            {/* Priorities */}
            <div className="space-y-3">
              <label className="block font-bold text-[#2C3E35] text-sm">اولویت‌های کلیدی فضای زندگی (حداقل ۳ مورد)</label>
              <div className="flex flex-wrap gap-2.5">
                {priorityOptions.map((item) => {
                  const isSelected = pulse.priorities.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      onClick={() => togglePriority(item)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                        isSelected
                          ? 'bg-[#2C3E35] text-[#F4EDE2] border-[#2C3E35] shadow-sm'
                          : 'bg-white text-[#2C3E35] border-[#D4A373]/30 hover:bg-[#F4EDE2]/50'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-4 flex items-center justify-between border-t border-[#D4A373]/20">
              <button
                type="button"
                onClick={() => onNavigate?.('landing')}
                className="text-sm font-semibold text-[#2C3E35]/70 hover:text-[#2C3E35] flex items-center gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                <span>بازگشت به صفحه اصلی</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting || !!budgetError}
                className="bg-[#D4A373] hover:bg-[#c29163] disabled:opacity-50 text-[#2C3E35] font-extrabold px-8 py-3.5 rounded-2xl shadow-md transition-all flex items-center gap-3 text-base"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-[#2C3E35] border-t-transparent animate-spin"></span>
                    <span>در حال ذخیره و پردازش...</span>
                  </>
                ) : (
                  <>
                    <span>ثبت پروفایل و رفتن به طراحی پلان</span>
                    <ArrowLeft className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

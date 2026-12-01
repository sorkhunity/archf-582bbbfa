import React, { useState } from 'react';
import { Sparkles, Heart, Users, DollarSign, Check, Shield, ArrowRight, RefreshCw, Sliders, Award, ThumbsUp } from 'lucide-react';
import { FamilyPulseData } from '../types';
import { INITIAL_FAMILY_PULSE } from '../data/seedData';

interface FamilyPulseProps {
  initialData?: FamilyPulseData;
  onSave: (data: FamilyPulseData) => void;
  onProceedToOnboarding: () => void;
}

export const FamilyPulse: React.FC<FamilyPulseProps> = ({ initialData, onSave, onProceedToOnboarding }) => {
  const [pulse, setPulse] = useState<FamilyPulseData>(initialData || INITIAL_FAMILY_PULSE);
  const [customPriority, setCustomPriority] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);

  const handleSliderChange = (field: keyof FamilyPulseData, val: number) => {
    setPulse(prev => ({ ...prev, [field]: val }));
  };

  const handleColorVibeChange = (vibe: FamilyPulseData['colorVibe']) => {
    setPulse(prev => ({ ...prev, colorVibe: vibe }));
  };

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setPulse(prev => ({ ...prev, budgetToman: val }));
  };

  const addPriority = () => {
    if (!customPriority.trim()) return;
    setPulse(prev => ({
      ...prev,
      priorities: [...prev.priorities, customPriority.trim()]
    }));
    setCustomPriority('');
  };

  const removePriority = (index: number) => {
    setPulse(prev => ({
      ...prev,
      priorities: prev.priorities.filter((_, i) => i !== index)
    }));
  };

  const handleSaveAndAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAiAnalyzing(true);
    setTimeout(() => {
      setIsAiAnalyzing(false);
      setSavedSuccess(true);
      onSave?.(pulse);
      setTimeout(() => setSavedSuccess(false), 3000);
    }, 1200);
  };

  const formatToman = (toman: number) => {
    if (toman >= 1000000000) {
      return (toman / 1000000000).toFixed(1) + ' میلیارد تومان';
    }
    return (toman / 1000000).toLocaleString('fa-IR') + ' میلیون تومان';
  };

  return (
    <div className="min-h-dvh bg-[#F4EDE2] py-12 px-4 sm:px-6 lg:px-8 text-[#2C3E35]">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#D4A373]/20 text-center space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/10 rounded-full blur-2xl"></div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4A373]/20 text-[#2C3E35] text-xs font-bold">
            <Sparkles className="w-4 h-4 text-[#D4A373]" />
            <span>پروفایل سلیقه و بودجه خانواده (Family Pulse)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            هماهنگی سلیقه اعضای خانواده با هوش مصنوعی آرک‌فلو
          </h1>
          <p className="text-[#2C3E35]/80 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            اختلاف سلیقه اعضای خانواده در بازسازی منزل رایج است. با تنظیم وزن‌های سلیقه و بودجه ریالی دقیق، بهترین سبک هماهنگ با همه اعضا را دریافت کنید. مناسب پرسونا سارا و طراحان آرش.
          </p>
        </div>

        {savedSuccess && (
          <div className="p-4 bg-[#2C3E35] text-[#F4EDE2] rounded-2xl flex items-center justify-between shadow-lg animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#D4A373] text-[#2C3E35] flex items-center justify-center font-bold">
                <Check className="w-5 h-5" />
              </div>
              <span className="font-medium">پروفایل خانواده با موفقیت ذخیره شد و وزن‌های سلیقه بروزرسانی شد!</span>
            </div>
            <button
              onClick={onProceedToOnboarding}
              className="px-4 py-2 bg-[#D4A373] text-[#2C3E35] text-sm font-bold rounded-xl hover:bg-[#D4A373]/95 transition-colors flex items-center gap-2"
            >
              <span>مرحله بعدی: آپلود پلان</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </div>
        )}

        <form onSubmit={handleSaveAndAnalyze} className="space-y-8">
          
          {/* Sliders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Modern vs Traditional */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#D4A373]/20 space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-bold text-lg flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-[#D4A373]" />
                  <span>مدرن در برابر سنتی و اصیل</span>
                </label>
                <span className="px-3 py-1 bg-[#F4EDE2] text-[#2C3E35] rounded-xl text-sm font-bold">
                  {pulse.modernVsTraditional}% مدرن
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={pulse.modernVsTraditional}
                onChange={e => handleSliderChange('modernVsTraditional', Number(e.target.value))}
                className="w-full accent-[#D4A373] cursor-pointer h-2 bg-[#F4EDE2] rounded-lg"
              />
              <div className="flex justify-between text-xs text-[#2C3E35]/60">
                <span>۰٪ (کاملاً سنتی و کلاسیک)</span>
                <span>۱۰۰٪ (مینیمال و مدرن)</span>
              </div>
            </div>

            {/* Minimal vs Cozy */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#D4A373]/20 space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-bold text-lg flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#D4A373]" />
                  <span>مینیمال در برابر گرم و دنج (Cozy)</span>
                </label>
                <span className="px-3 py-1 bg-[#F4EDE2] text-[#2C3E35] rounded-xl text-sm font-bold">
                  {pulse.minimalVsCozy}% دنج
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={pulse.minimalVsCozy}
                onChange={e => handleSliderChange('minimalVsCozy', Number(e.target.value))}
                className="w-full accent-[#D4A373] cursor-pointer h-2 bg-[#F4EDE2] rounded-lg"
              />
              <div className="flex justify-between text-xs text-[#2C3E35]/60">
                <span>۰٪ (سرد و بسیار ساده)</span>
                <span>۱۰۰٪ (گرم، بافت‌دار و صمیمی)</span>
              </div>
            </div>

          </div>

          {/* Color Vibe & Family Members */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Color Vibe */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#D4A373]/20 space-y-4">
              <label className="font-bold text-lg block">پالت رنگی ترجیحی خانواده</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'warm', name: 'گرم و خاکی (نسکافه‌ای/سفال)', color: 'bg-[#D4A373]' },
                  { id: 'neutral', name: 'خنثی روشن (طوسی/سفید)', color: 'bg-[#DCD7C9]' },
                  { id: 'earthy', name: 'طبیعی چوبی و سبزیجات', color: 'bg-[#2C3E35]' },
                  { id: 'bold', name: 'جسورانه و خاص', color: 'bg-[#A27B5C]' }
                ].map(item => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => handleColorVibeChange(item.id as any)}
                    className={`p-3 rounded-2xl border text-right flex items-center gap-3 transition-all ${
                      pulse.colorVibe === item.id
                        ? 'border-[#2C3E35] bg-[#2C3E35] text-[#F4EDE2] shadow-md'
                        : 'border-[#D4A373]/30 bg-[#F4EDE2]/50 hover:bg-[#F4EDE2]'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full ${item.color} flex-shrink-0 border border-white/40`}></span>
                    <span className="text-xs font-bold leading-snug">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget & Members */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#D4A373]/20 space-y-6">
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-base flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-[#D4A373]" />
                    <span>بودجه کل بازسازی (تومان)</span>
                  </label>
                  <span className="text-sm font-extrabold text-[#D4A373]">
                    {formatToman(pulse.budgetToman)}
                  </span>
                </div>
                <input
                  type="range"
                  min="100000000"
                  max="3000000000"
                  step="50000000"
                  value={pulse.budgetToman}
                  onChange={handleBudgetChange}
                  className="w-full accent-[#D4A373] cursor-pointer h-2 bg-[#F4EDE2] rounded-lg"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-base flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#D4A373]" />
                    <span>تعداد اعضای خانواده</span>
                  </label>
                  <span className="px-3 py-1 bg-[#F4EDE2] text-[#2C3E35] font-bold rounded-xl text-sm">
                    {pulse.familyMembersCount} نفر
                  </span>
                </div>
                <div className="flex gap-2">
                  {[2, 3, 4, 5, 6].map(num => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setPulse(p => ({ ...p, familyMembersCount: num }))}
                      className={`flex-1 py-2 rounded-xl text-sm font-bold border transition-colors ${
                        pulse.familyMembersCount === num
                          ? 'bg-[#2C3E35] text-[#F4EDE2] border-[#2C3E35]'
                          : 'bg-[#F4EDE2]/50 text-[#2C3E35] border-[#D4A373]/30 hover:bg-[#F4EDE2]'
                      }`}
                    >
                      {num} نفر
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Priorities & Wishes */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#D4A373]/20 space-y-4">
            <label className="font-bold text-lg block flex items-center gap-2">
              <Award className="w-5 h-5 text-[#D4A373]" />
              <span>اولویت‌ها و خواسته‌های کلیدی خانواده (کارت‌های سلیقه)</span>
            </label>
            
            <div className="flex flex-wrap gap-2">
              {pulse.priorities.map((item, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-[#F4EDE2] text-[#2C3E35] text-sm font-medium border border-[#D4A373]/30"
                >
                  <ThumbsUp className="w-3.5 h-3.5 text-[#D4A373]" />
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => removePriority(index)}
                    className="w-4 h-4 rounded-full hover:bg-[#2C3E35] hover:text-[#F4EDE2] flex items-center justify-center text-xs transition-colors"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              <input
                type="text"
                placeholder="مثلاً: جزیره آشپزخانه بزرگ، فضای بازی کودک، نور طبیعی زیاد..."
                value={customPriority}
                onChange={e => setCustomPriority(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addPriority(); }}}
                className="flex-1 px-4 py-2.5 rounded-2xl border border-[#D4A373]/30 focus:outline-none focus:ring-2 focus:ring-[#2C3E35] text-sm bg-[#F4EDE2]/30"
              />
              <button
                type="button"
                onClick={addPriority}
                className="px-6 py-2.5 bg-[#2C3E35] text-[#F4EDE2] text-sm font-bold rounded-2xl hover:bg-[#2C3E35]/90 transition-colors"
              >
                افزودن خواسته‌ها
              </button>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <button
              type="submit"
              disabled={isAiAnalyzing}
              className="w-full sm:w-auto px-8 py-4 bg-[#D4A373] text-[#2C3E35] font-extrabold rounded-2xl shadow-md hover:bg-[#D4A373]/90 transition-all flex items-center justify-center gap-3 text-base"
            >
              {isAiAnalyzing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>هوش مصنوعی در حال تحلیل سلیقه خانواده...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>ذخیره پروفایل و تحلیل هوش مصنوعی</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onProceedToOnboarding}
              className="w-full sm:w-auto px-8 py-4 bg-[#2C3E35] text-[#F4EDE2] font-extrabold rounded-2xl hover:bg-[#2C3E35]/90 transition-all flex items-center justify-center gap-3 text-base"
            >
              <span>مرحله بعد: آپلود پلان و عکس فضا</span>
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

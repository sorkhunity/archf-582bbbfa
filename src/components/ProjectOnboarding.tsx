import React, { useState } from 'react';
import { Upload, FileText, Image as ImageIcon, Sparkles, ArrowRight, CheckCircle2, Building2, Home, Store, Layers } from 'lucide-react';
import { ProjectData, UserPersonaType } from '../types';

interface ProjectOnboardingProps {
  onProjectCreated: (project: ProjectData) => void;
  onProceedToDashboard: () => void;
}

export const ProjectOnboarding: React.FC<ProjectOnboardingProps> = ({ onProjectCreated, onProceedToDashboard }) => {
  const [title, setTitle] = useState('بازسازی آپارتمان مسکونی سعادت‌آباد');
  const [clientName, setClientName] = useState('سارا رضایی');
  const [persona, setPersona] = useState<UserPersonaType>('sara');
  const [propertyType, setPropertyType] = useState<ProjectData['propertyType']>('apartment');
  const [areaSqm, setAreaSqm] = useState(130);
  const [budgetToman, setBudgetToman] = useState(650000000);
  const [floorPlanName, setFloorPlanName] = useState('saadat_abad_130sqm.dwg');
  const [spacePhotoUrl, setSpacePhotoUrl] = useState('/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg');
  
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleSimulatedUpload = (type: 'plan' | 'photo') => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      if (type === 'plan') {
        setFloorPlanName('verified_floor_plan_autocad.dwg');
      } else {
        setSpacePhotoUrl('/__l5e/assets-v1/99b3bd2c-5232-42e4-9bee-e40f1a11d992/prototype-real-estate.jpg');
      }
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 2500);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProj: ProjectData = {
      title,
      clientName,
      persona,
      propertyType,
      areaSqm,
      budgetToman,
      selectedStyleId: 'modern-iranian',
      floorPlanName,
      spacePhotoUrl,
      createdAt: '1402/11/20'
    };
    onProjectCreated?.(newProj);
    onProceedToDashboard?.();
  };

  return (
    <div className="min-h-dvh bg-[#F4EDE2] py-12 px-4 sm:px-6 lg:px-8 text-[#2C3E35]">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#D4A373]/20 text-center space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/10 rounded-full blur-2xl"></div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4A373]/20 text-[#2C3E35] text-xs font-bold">
            <Layers className="w-4 h-4 text-[#D4A373]" />
            <span>ورودی پروژه و آپلود هوش مصنوعی (Project Onboarding)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            آپلود پلان دو‌بعدی و عکس فضا برای تولید رندر در ۱۰ دقیقه
          </h1>
          <p className="text-[#2C3E35]/80 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            سیستم هوش مصنوعی آرک‌فلو پلان اتوکد یا عکس فضای فعلی را تحلیل کرده و ابعاد و نورگیرها را به طور خودکار استخراج می‌کند.
          </p>
        </div>

        {uploadSuccess && (
          <div className="p-4 bg-[#2C3E35] text-[#F4EDE2] rounded-2xl flex items-center gap-3 shadow-lg animate-fade-in">
            <CheckCircle2 className="w-6 h-6 text-[#D4A373]" />
            <span className="font-medium">فایل با موفقیت بارگذاری و توسط موتور هندسی آرک‌فلو پردازش شد!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Basic Info */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-[#D4A373]/20 space-y-6">
            <h3 className="text-xl font-bold border-b border-[#D4A373]/20 pb-4">اطلاعات کلی پروژه و کارفرما</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <label className="text-sm font-bold block">عنوان پروژه</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#D4A373]/30 focus:outline-none focus:ring-2 focus:ring-[#2C3E35] text-sm bg-[#F4EDE2]/30 font-medium"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold block">نام کارفرما / صاحب‌خانه</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#D4A373]/30 focus:outline-none focus:ring-2 focus:ring-[#2C3E35] text-sm bg-[#F4EDE2]/30 font-medium"
                  required
                />
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="space-y-2">
                <label className="text-sm font-bold block">انتخاب پرسونا</label>
                <select
                  value={persona}
                  onChange={e => setPersona(e.target.value as any)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#D4A373]/30 focus:outline-none focus:ring-2 focus:ring-[#2C3E35] text-sm bg-[#F4EDE2]/30 font-medium"
                >
                  <option value="sara">سارا (صاحب‌خانه خانواده‌محور)</option>
                  <option value="arash">آرش (طراح داخلی و معماری)</option>
                  <option value="kamran">کامران (سازنده مسکن / استیجینگ)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold block">نوع ملک</label>
                <select
                  value={propertyType}
                  onChange={e => setPropertyType(e.target.value as any)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#D4A373]/30 focus:outline-none focus:ring-2 focus:ring-[#2C3E35] text-sm bg-[#F4EDE2]/30 font-medium"
                >
                  <option value="apartment">آپارتمان مسکونی</option>
                  <option value="villa">ویلایی / دوبلکس</option>
                  <option value="commercial">اداری / تجاری</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold block">متراژ بنا (مترمربع)</label>
                <input
                  type="number"
                  min="30"
                  max="2000"
                  value={areaSqm}
                  onChange={e => setAreaSqm(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border border-[#D4A373]/30 focus:outline-none focus:ring-2 focus:ring-[#2C3E35] text-sm bg-[#F4EDE2]/30 font-medium"
                  required
                />
              </div>

            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold block">بودجه تقریبی (تومان)</label>
              <input
                type="number"
                step="10000000"
                value={budgetToman}
                onChange={e => setBudgetToman(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-2xl border border-[#D4A373]/30 focus:outline-none focus:ring-2 focus:ring-[#2C3E35] text-sm bg-[#F4EDE2]/30 font-medium"
                required
              />
              <span className="text-xs text-[#2C3E35]/60">بودجه کل ساخت و بازسازی به تومان</span>
            </div>

          </div>

          {/* Upload Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 2D Plan Upload */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#D4A373]/20 space-y-4 text-center">
              <div className="w-14 h-14 bg-[#D4A373]/20 rounded-2xl flex items-center justify-center mx-auto text-[#2C3E35]">
                <FileText className="w-7 h-7 text-[#D4A373]" />
              </div>
              <h4 className="font-bold text-lg">پلان دوبعدی (CAD / PDF / Image)</h4>
              <p className="text-xs text-[#2C3E35]/70 leading-relaxed">
                فایل اتوکد، PDF یا تصویر پلان فعلی ساختمان را برای استخراج ابعاد بارگذاری کنید.
              </p>
              <div className="p-3 bg-[#F4EDE2]/50 rounded-2xl border border-dashed border-[#D4A373] text-xs font-medium text-[#2C3E35]">
                {floorPlanName}
              </div>
              <button
                type="button"
                disabled={isUploading}
                onClick={() => handleSimulatedUpload('plan')}
                className="w-full py-3 bg-[#2C3E35] text-[#F4EDE2] font-bold rounded-2xl hover:bg-[#2C3E35]/90 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Upload className="w-4 h-4 text-[#D4A373]" />
                <span>آپلود فایل پلان جدید</span>
              </button>
            </div>

            {/* Space Photo Upload */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#D4A373]/20 space-y-4 text-center">
              <div className="w-14 h-14 bg-[#D4A373]/20 rounded-2xl flex items-center justify-center mx-auto text-[#2C3E35]">
                <ImageIcon className="w-7 h-7 text-[#D4A373]" />
              </div>
              <h4 className="font-bold text-lg">عکس فضای فعلی (قبل از بازسازی)</h4>
              <p className="text-xs text-[#2C3E35]/70 leading-relaxed">
                تصویر وضعیت فعلی نشیمن یا آشپزخانه را برای رندر هوش مصنوعی بارگذاری کنید.
              </p>
              <div className="relative h-20 rounded-2xl overflow-hidden border border-[#D4A373]/30">
                <img src={spacePhotoUrl} alt="Space" className="w-full h-full object-cover" />
              </div>
              <button
                type="button"
                disabled={isUploading}
                onClick={() => handleSimulatedUpload('photo')}
                className="w-full py-3 bg-[#2C3E35] text-[#F4EDE2] font-bold rounded-2xl hover:bg-[#2C3E35]/90 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Upload className="w-4 h-4 text-[#D4A373]" />
                <span>آپلود عکس فضا</span>
              </button>
            </div>

          </div>

          {/* Proceed Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-8 py-4 bg-[#D4A373] text-[#2C3E35] font-extrabold rounded-2xl shadow-md hover:bg-[#D4A373]/90 transition-all flex items-center gap-3 text-base"
            >
              <Sparkles className="w-5 h-5" />
              <span>پردازش هوش مصنوعی و ورود به داشبورد مقایسه سبک‌ها</span>
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

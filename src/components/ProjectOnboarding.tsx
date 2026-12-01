import React, { useState, useRef } from 'react';
import { Upload, FileText, Image as ImageIcon, CheckCircle2, ArrowLeft, Building2, Home } from 'lucide-react';
import { ProjectData, UserPersonaType } from '../types';

interface ProjectOnboardingProps {
  onProjectCreated: (project: ProjectData) => void;
}

export const ProjectOnboarding: React.FC<ProjectOnboardingProps> = ({ onProjectCreated }) => {
  const [title, setTitle] = useState('آپارتمان مسکونی سعادت‌آباد');
  const [persona, setPersona] = useState<UserPersonaType>('sara');
  const [clientName, setClientName] = useState('سارا رضایی');
  const [propertyType, setPropertyType] = useState<'apartment' | 'villa' | 'commercial'>('apartment');
  const [areaSqm, setAreaSqm] = useState<number>(135);
  const [budgetToman, setBudgetToman] = useState<number>(650000000);
  const [floorPlanFile, setFloorPlanFile] = useState<string>('saadat_abad_plan.dwg');
  const [spacePhoto, setSpacePhoto] = useState<string>('/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const floorPlanInputRef = useRef<HTMLInputElement>(null);
  const spacePhotoInputRef = useRef<HTMLInputElement>(null);

  const handleFloorPlanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFloorPlanFile(file.name);
    }
  };

  const handleSpacePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSpacePhoto(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      const newProj: ProjectData = {
        title,
        persona,
        clientName,
        propertyType,
        areaSqm,
        budgetToman,
        selectedStyleId: 'modern-iranian',
        floorPlanName: floorPlanFile,
        spacePhotoUrl: spacePhoto,
        createdAt: '1403/01/15'
      };
      setTimeout(() => {
        onProjectCreated?.(newProj);
      }, 1000);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-[#D4A373]/20 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4EDE2] text-[#2C3E35] text-xs font-bold border border-[#D4A373]/30">
            <Upload className="w-4 h-4 text-[#D4A373]" />
            <span>ورودی پروژه و پلان (Project Onboarding)</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#2C3E35]">ثبت مشخصات فضا و آپلود پلان دو‌بعدی</h1>
          <p className="text-[#2C3E35]/70 max-w-2xl mx-auto text-sm">
            پلان معماری یا عکس فضای فعلی را بارگذاری کنید تا هوش مصنوعی آرک‌فلو ابعاد و پتانسیل بازسازی را آنالیز کند.
          </p>
        </div>

        {success ? (
          <div className="py-16 text-center space-y-4 bg-[#F4EDE2]/50 rounded-2xl border border-[#D4A373]/30 animate-fade-in">
            <div className="w-16 h-16 bg-[#2C3E35] text-[#D4A373] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#2C3E35]">پروژه با موفقیت ایجاد شد!</h3>
            <p className="text-sm text-[#2C3E35]/70">هوش مصنوعی در حال پردازش رندرها و سبک‌هاست...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="block font-bold text-[#2C3E35] text-sm">عنوان پروژه</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F4EDE2]/30 border border-[#D4A373]/40 rounded-xl font-bold text-[#2C3E35] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]"
                />
              </div>

              <div className="space-y-3">
                <label className="block font-bold text-[#2C3E35] text-sm">انتخاب پرسونا / کاربر</label>
                <select
                  value={persona}
                  onChange={(e) => {
                    const p = e.target.value as UserPersonaType;
                    setPersona(p);
                    if (p === 'sara') setClientName('سارا رضایی (صاحب‌خانه)');
                    if (p === 'arash') setClientName('مهندس آرش نیازی (طراح)');
                    if (p === 'kamran') setClientName('کامران عزیزی (سازنده مسکن)');
                  }}
                  className="w-full px-4 py-3 bg-[#F4EDE2]/30 border border-[#D4A373]/40 rounded-xl font-bold text-[#2C3E35] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]"
                >
                  <option value="sara">سارا (صاحب‌خانه - هماهنگی سلیقه خانواده)</option>
                  <option value="arash">آرش (طراح مستقل - بریف سریع کارفرما)</option>
                  <option value="kamran">کامران (سازنده مسکن - استیجینگ مجازی)</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="block font-bold text-[#2C3E35] text-sm">نام کارفرما یا مالک</label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F4EDE2]/30 border border-[#D4A373]/40 rounded-xl font-bold text-[#2C3E35] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]"
                />
              </div>

              <div className="space-y-3">
                <label className="block font-bold text-[#2C3E35] text-sm">نوع کاربری ملک</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'apartment', label: 'آپارتمان مسکونی' },
                    { id: 'villa', label: 'ویلایی / دوبلکس' },
                    { id: 'commercial', label: 'تجاری / اداری' }
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setPropertyType(item.id as any)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition-all ${
                        propertyType === item.id
                          ? 'bg-[#2C3E35] text-[#F4EDE2] border-[#2C3E35]'
                          : 'bg-[#F4EDE2]/20 text-[#2C3E35] border-[#D4A373]/30 hover:bg-[#F4EDE2]/60'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="block font-bold text-[#2C3E35] text-sm">متراژ فضا (مترمربع)</label>
                <input
                  type="number"
                  min="20"
                  max="2000"
                  value={areaSqm}
                  onChange={(e) => setAreaSqm(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-[#F4EDE2]/30 border border-[#D4A373]/40 rounded-xl font-bold text-[#2C3E35] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]"
                />
              </div>

              <div className="space-y-3">
                <label className="block font-bold text-[#2C3E35] text-sm">بودجه تخمینی (تومان)</label>
                <input
                  type="number"
                  step="10000000"
                  value={budgetToman}
                  onChange={(e) => setBudgetToman(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-[#F4EDE2]/30 border border-[#D4A373]/40 rounded-xl font-bold text-[#2C3E35] focus:outline-none focus:ring-2 focus:ring-[#2C3E35]"
                />
              </div>
            </div>

            {/* File Upload zone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#D4A373]/20">
              <input
                type="file"
                ref={floorPlanInputRef}
                onChange={handleFloorPlanChange}
                accept=".dwg,.pdf,.png,.jpg,.jpeg"
                className="hidden"
              />
              <div className="border-2 border-dashed border-[#D4A373]/50 rounded-2xl p-6 text-center space-y-3 bg-[#F4EDE2]/20 hover:bg-[#F4EDE2]/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#2C3E35] text-[#D4A373] flex items-center justify-center mx-auto">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2C3E35] text-sm">آپلود پلان دو‌بعدی (DWG / PDF / Image)</h4>
                  <p className="text-xs text-[#2C3E35]/60 mt-1">فایل انتخابی: {floorPlanFile}</p>
                </div>
                <button
                  type="button"
                  onClick={() => floorPlanInputRef.current?.click()}
                  className="px-4 py-2 bg-[#2C3E35] text-[#F4EDE2] text-xs font-bold rounded-xl hover:bg-[#D4A373] hover:text-[#2C3E35] transition-colors"
                >
                  تغییر فایل پلان
                </button>
              </div>

              <input
                type="file"
                ref={spacePhotoInputRef}
                onChange={handleSpacePhotoChange}
                accept="image/*"
                className="hidden"
              />
              <div className="border-2 border-dashed border-[#D4A373]/50 rounded-2xl p-6 text-center space-y-3 bg-[#F4EDE2]/20 hover:bg-[#F4EDE2]/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#2C3E35] text-[#D4A373] flex items-center justify-center mx-auto overflow-hidden">
                  {spacePhoto ? (
                    <img src={spacePhoto} alt="Space preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-[#2C3E35] text-sm">آپلود عکس فضای فعلی (اختیاری)</h4>
                  <p className="text-xs text-[#2C3E35]/60 mt-1">
                    {spacePhoto ? 'عکس فضای شما بارگذاری شد' : 'آماده برای هوش مصنوعی بازسازی آرک‌فلو'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => spacePhotoInputRef.current?.click()}
                  className="px-4 py-2 bg-[#2C3E35] text-[#F4EDE2] text-xs font-bold rounded-xl hover:bg-[#D4A373] hover:text-[#2C3E35] transition-colors"
                >
                  بارگذاری عکس فضا
                </button>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-6 border-t border-[#D4A373]/20 flex justify-between items-center">
              <span className="text-xs text-[#2C3E35]/70">
                زمان تخمینی تولید رندر با هوش مصنوعی: کمتر از ۱۰ دقیقه
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 bg-[#D4A373] text-[#2C3E35] font-extrabold rounded-xl hover:bg-[#2C3E35] hover:text-[#F4EDE2] transition-colors shadow-sm flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>در حال پردازش هوش مصنوعی...</span>
                ) : (
                  <>
                    <span>ایجاد پروژه و تولید رندرهای ۳بعدی</span>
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

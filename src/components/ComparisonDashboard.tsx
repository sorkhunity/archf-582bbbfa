import React, { useState } from 'react';
import { 
  Sparkles, Layers, Sliders, DollarSign, CheckCircle2, RefreshCw, 
  Download, Share2, Eye, Palette, Home, ShieldCheck, ArrowLeft, ArrowRight,
  UserCheck, Building2, Zap, Bookmark
} from 'lucide-react';
import { ProjectData, DesignStyle } from '../types';
import { MOCK_STYLES, MOCK_MATERIALS } from '../data/seedData';

interface ComparisonDashboardProps {
  currentProject: ProjectData;
  onSelectProject: (proj: ProjectData) => void;
  projects: ProjectData[];
  onNavigate: (route: string) => void;
  showToast: (msg: string) => void;
}

export const ComparisonDashboard: React.FC<ComparisonDashboardProps> = ({ currentProject = {}, onSelectProject, projects = [], onNavigate, showToast }) => {
  const [selectedStyleId, setSelectedStyleId] = useState<string>(currentProject.selectedStyleId || MOCK_STYLES[0].id);
  const [activeTab, setActiveTab] = useState<'renders' | 'materials' | 'budget' | 'staging'>('renders');
  const [selectedMaterials, setSelectedMaterials] = useState<Record<string, string>>({
    flooring: 'm1',
    wall: 'm3',
    cabinet: 'm5'
  });
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [generationCount, setGenerationCount] = useState<number>(3);

  // Find style object
  const currentStyle = MOCK_STYLES.find(s => s.id === selectedStyleId) || MOCK_STYLES[0];

  // Calculate dynamic estimated budget based on area and selected materials
  const baseCost = currentStyle.estimatedCostPerSqm * currentProject.areaSqm;
  const materialDelta = Object.entries(selectedMaterials).reduce((acc, [category, matId]) => {
    const mat = MOCK_MATERIALS.find(m => m.id === matId);
    return acc + (mat ? mat.priceDeltaPerSqm * currentProject.areaSqm * 0.3 : 0);
  }, 0);
  const totalEstimatedCost = Math.round(baseCost + materialDelta);

  const handleGenerateAiRender = () => {
    setIsGeneratingAI(true);
    showToast?.('هوش مصنوعی آرک‌فلو در حال سنتز رندر جدید با نورپردازی و متریال انتخابی است...');
    setTimeout(() => {
      setIsGeneratingAI(false);
      setGenerationCount(prev => prev + 1);
      showToast?.('رندر ۳بعدی با موفقیت آپدیت شد!');
    }, 2500);
  };

  const handleSaveProjectChanges = () => {
    showToast?.('تغییرات پروژه، پالت رنگی و متریال‌ها با موفقیت ذخیره شد.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Top Bar / Project Switcher & Persona Indicator */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#D4A373]/20 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-[#2C3E35] text-[#D4A373] rounded-2xl flex items-center justify-center font-bold text-xl shadow-inner">
            <Home className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#F4EDE2] text-[#2C3E35] text-xs font-bold rounded-full border border-[#D4A373]/30">
                {currentProject.propertyType === 'apartment' ? 'آپارتمان مسکونی' : currentProject.propertyType === 'villa' ? 'ویلای لوکس' : 'فضای تجاری'}
              </span>
              <span className="text-xs text-[#2C3E35]/60 font-medium">متراژ: {currentProject.areaSqm} مترمربع</span>
            </div>
            <h1 className="text-2xl font-extrabold text-[#2C3E35] mt-1">{currentProject.title}</h1>
          </div>
        </div>

        {/* Project Selector & Persona Badge */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-[#F4EDE2]/50 px-4 py-2 rounded-2xl border border-[#D4A373]/30">
            <span className="text-xs font-bold text-[#2C3E35]/70">تغییر پروژه:</span>
            <select
              value={currentProject.id}
              onChange={(e) => {
                const found = projects.find(p => p.id === e.target.value);
                if (found) {
                  onSelectProject?.(found);
                  setSelectedStyleId(found.selectedStyleId || MOCK_STYLES[0].id);
                  showToast?.(`پروژه «${found.title}» بارگذاری شد.`);
                }
              }}
              className="bg-transparent text-sm font-bold text-[#2C3E35] focus:outline-none cursor-pointer"
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => onNavigate?.('onboarding')}
            className="px-4 py-2.5 bg-[#2C3E35] text-[#F4EDE2] text-xs font-bold rounded-xl hover:bg-[#D4A373] hover:text-[#2C3E35] transition-colors shadow-sm flex items-center gap-2"
          >
            <span>+ پروژه جدید</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D4A373]/20 space-y-2">
          <div className="text-xs font-bold text-[#2C3E35]/60 flex items-center justify-between">
            <span>برآورد هزینه کل</span>
            <DollarSign className="w-4 h-4 text-[#D4A373]" />
          </div>
          <div className="text-2xl font-extrabold text-[#2C3E35]">
            {(totalEstimatedCost / 1000000).toLocaleString('fa-IR')} <span className="text-sm font-normal">میلیون تومان</span>
          </div>
          <div className="text-xs text-emerald-600 font-bold flex items-center gap-1">
            <span>✓ متناسب با بودجه خانواده ({ (currentProject.budgetToman / 1000000).toLocaleString('fa-IR') } م‌ت)</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D4A373]/20 space-y-2">
          <div className="text-xs font-bold text-[#2C3E35]/60 flex items-center justify-between">
            <span>درصد تطابق با سلیقه</span>
            <Sparkles className="w-4 h-4 text-[#D4A373]" />
          </div>
          <div className="text-2xl font-extrabold text-[#2C3E35]">
            {currentStyle.matchScore}٪ <span className="text-sm font-normal text-[#2C3E35]/70">تطابق بالا</span>
          </div>
          <div className="w-full bg-[#F4EDE2] rounded-full h-2 overflow-hidden">
            <div className="bg-[#D4A373] h-full rounded-full" style={{ width: `${currentStyle.matchScore}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D4A373]/20 space-y-2">
          <div className="text-xs font-bold text-[#2C3E35]/60 flex items-center justify-between">
            <span>زمان تخمینی اجرا</span>
            <Layers className="w-4 h-4 text-[#D4A373]" />
          </div>
          <div className="text-2xl font-extrabold text-[#2C3E35]">۴۵ روز کاری</div>
          <div className="text-xs text-[#2C3E35]/60">طراحی و نظارت هوشمند آرک‌فلو</div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#D4A373]/20 space-y-2">
          <div className="text-xs font-bold text-[#2C3E35]/60 flex items-center justify-between">
            <span>رندرهای هوش مصنوعی</span>
            <Zap className="w-4 h-4 text-[#D4A373]" />
          </div>
          <div className="text-2xl font-extrabold text-[#2C3E35]">{generationCount} نسخه آماده</div>
          <button 
            onClick={handleGenerateAiRender}
            disabled={isGeneratingAI}
            className="text-xs text-[#D4A373] font-bold hover:underline flex items-center gap-1"
          >
            <span>+ تولید رندر جدید (AI)</span>
          </button>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex border-b border-[#D4A373]/30 gap-8 overflow-x-auto">
        {[
          { id: 'renders', label: 'مقایسه سبک‌ها و رندرهای سه‌بعدی', icon: Eye },
          { id: 'materials', label: 'انتخاب متریال و پالت رنگی', icon: Palette },
          { id: 'budget', label: 'تحلیل بودجه و ریزهزینه‌ها', icon: DollarSign },
          { id: 'staging', label: 'استیجینگ مجازی و چیدمان', icon: Home }
        ].map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 flex items-center gap-2 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
                isActive
                  ? 'border-[#2C3E35] text-[#2C3E35]'
                  : 'border-transparent text-[#2C3E35]/60 hover:text-[#2C3E35]'
              }`}
            >
              <IconComp className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: RENDERS & STYLES */}
      {activeTab === 'renders' && (
        <div className="space-y-8 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Style selector cards */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#2C3E35]">سبک‌های معماری پیشنهادی خانواده</h3>
              <p className="text-xs text-[#2C3E35]/70">
                بر اساس سلیقه خانواده، سیستم هوش مصنوعی این سه سبک را با بیشترین سازگاری رتبه‌بندی کرده است:
              </p>

              <div className="space-y-3">
                {MOCK_STYLES.map((style) => {
                  const isSelected = style.id === selectedStyleId;
                  return (
                    <div
                      key={style.id}
                      onClick={() => setSelectedStyleId(style.id)}
                      className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                        isSelected
                          ? 'bg-[#2C3E35] text-[#F4EDE2] border-[#2C3E35] shadow-md'
                          : 'bg-white text-[#2C3E35] border-[#D4A373]/30 hover:bg-[#F4EDE2]/40'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="font-extrabold text-base">{style.name}</h4>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          isSelected ? 'bg-[#D4A373] text-[#2C3E35]' : 'bg-[#F4EDE2] text-[#2C3E35]'
                        }`}>
                          {style.matchScore}٪ تطابق
                        </span>
                      </div>
                      <p className={`text-xs mt-1.5 ${isSelected ? 'text-[#F4EDE2]/80' : 'text-[#2C3E35]/70'}`}>
                        {style.subtitle}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-xs font-bold">
                        <span>هزینه تقریب: {(style.estimatedCostPerSqm / 1000000).toLocaleString('fa-IR')} م‌ت / متر</span>
                        <span>{isSelected ? 'انتخاب شده ✓' : 'انتخاب سبک'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Big Render Viewport */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-[#D4A373]/20 space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-[#D4A373] uppercase tracking-wider">رندر زنده‌ی هوش مصنوعی</span>
                  <h3 className="text-xl font-extrabold text-[#2C3E35]">{currentStyle.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleGenerateAiRender}
                    disabled={isGeneratingAI}
                    className="px-4 py-2 bg-[#D4A373] text-[#2C3E35] text-xs font-bold rounded-xl hover:bg-[#2C3E35] hover:text-[#F4EDE2] transition-colors flex items-center gap-2 shadow-sm"
                  >
                    <RefreshCw className={`w-4 h-4 ${isGeneratingAI ? 'animate-spin' : ''}`} />
                    <span>تولید رندر جدید با AI</span>
                  </button>
                  <button
                    onClick={() => {
                      // Trigger real download to device local storage / browser download
                      const link = document.createElement('a');
                      link.href = currentStyle.image;
                      link.download = `archflow-render-${currentStyle.id}.jpg`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      showToast?.('رندر با کیفیت بالا در حافظه دستگاه شما دانلود شد.');
                    }}
                    className="p-2 bg-[#F4EDE2] text-[#2C3E35] rounded-xl hover:bg-[#D4A373] transition-colors"
                    title="دانلود رندر در حافظه دستگاه"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Image Preview Box */}
              <div className="relative rounded-2xl overflow-hidden shadow-inner aspect-[16/9] bg-[#2C3E35]/10 group">
                {isGeneratingAI ? (
                  <div className="absolute inset-0 bg-[#2C3E35]/95 flex flex-col items-center justify-center text-center p-6 space-y-4 text-[#F4EDE2] z-10 animate-fade-in">
                    <Sparkles className="w-12 h-12 text-[#D4A373] animate-bounce" />
                    <h4 className="text-xl font-bold">هوش مصنوعی در حال پردازش متریال و نورپردازی...</h4>
                    <p className="text-xs text-[#F4EDE2]/70 max-w-md">
                      شبکه‌های عصبی آرک‌فلو در حال اعمال بافت چوب طبیعی، انعکاس شیشه‌ها و نور گرم ۵۰۰۰K هستند.
                    </p>
                  </div>
                ) : null}
                <img
                  src={currentStyle.image}
                  alt={currentStyle.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-4 start-4 bg-[#2C3E35]/80 backdrop-blur-md text-[#F4EDE2] px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 border border-white/10">
                  <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                  <span>تولید شده توسط موتور رندر Archflow Diffusion v3.2</span>
                </div>
              </div>

              {/* Style Details & Color Palette */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#D4A373]/20">
                <div className="space-y-2">
                  <h4 className="font-bold text-[#2C3E35] text-sm">متریال‌های کلیدی این سبک:</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentStyle.keyMaterials.map((mat, i) => (
                      <span key={i} className="px-3 py-1 bg-[#F4EDE2] text-[#2C3E35] text-xs font-bold rounded-lg border border-[#D4A373]/30">
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-[#2C3E35] text-sm">پالت رنگی اختصاصی:</h4>
                  <div className="flex items-center gap-3">
                    {currentStyle.colorPalette.map((hex, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full shadow-md border-2 border-white flex items-center justify-center text-[10px] text-white font-bold"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MATERIALS */}
      {activeTab === 'materials' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#D4A373]/20 space-y-8 animate-fade-in">
          <div>
            <h3 className="text-xl font-extrabold text-[#2C3E35]">تعویض متریال و به‌روزرسانی آنی بودجه</h3>
            <p className="text-xs text-[#2C3E35]/70 mt-1">
              با تغییر کف‌پوش، دیوارپوش و کابینت‌ها، تأثیر قیمت دقیقاً روی بودجه کل محاسبه می‌شود.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Flooring */}
            <div className="space-y-3 p-5 bg-[#F4EDE2]/30 rounded-2xl border border-[#D4A373]/20">
              <h4 className="font-bold text-[#2C3E35] text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4A373]"></span>
                <span>کف‌پوش (Flooring)</span>
              </h4>
              <div className="space-y-2">
                {MOCK_MATERIALS.filter(m => m.category === 'flooring').map((mat) => {
                  const isSelected = selectedMaterials.flooring === mat.id;
                  return (
                    <button
                      key={mat.id}
                      onClick={() => setSelectedMaterials({ ...selectedMaterials, flooring: mat.id })}
                      className={`w-full p-3 rounded-xl text-start text-xs font-bold transition-all border flex items-center justify-between ${
                        isSelected 
                          ? 'bg-[#2C3E35] text-[#F4EDE2] border-[#2C3E35]' 
                          : 'bg-white text-[#2C3E35] border-[#D4A373]/30 hover:bg-[#F4EDE2]/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-black/20" style={{ backgroundColor: mat.colorHex }}></span>
                        <span>{mat.name}</span>
                      </div>
                      <span className="text-[10px] opacity-80">
                        {mat.priceDeltaPerSqm === 0 ? 'پایه' : `${(mat.priceDeltaPerSqm / 1000).toLocaleString('fa-IR')} هزار ت`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wall */}
            <div className="space-y-3 p-5 bg-[#F4EDE2]/30 rounded-2xl border border-[#D4A373]/20">
              <h4 className="font-bold text-[#2C3E35] text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4A373]"></span>
                <span>دیوارپوش و رنگ (Wall)</span>
              </h4>
              <div className="space-y-2">
                {MOCK_MATERIALS.filter(m => m.category === 'wall').map((mat) => {
                  const isSelected = selectedMaterials.wall === mat.id;
                  return (
                    <button
                      key={mat.id}
                      onClick={() => setSelectedMaterials({ ...selectedMaterials, wall: mat.id })}
                      className={`w-full p-3 rounded-xl text-start text-xs font-bold transition-all border flex items-center justify-between ${
                        isSelected 
                          ? 'bg-[#2C3E35] text-[#F4EDE2] border-[#2C3E35]' 
                          : 'bg-white text-[#2C3E35] border-[#D4A373]/30 hover:bg-[#F4EDE2]/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-black/20" style={{ backgroundColor: mat.colorHex }}></span>
                        <span>{mat.name}</span>
                      </div>
                      <span className="text-[10px] opacity-80">
                        {mat.priceDeltaPerSqm === 0 ? 'پایه' : `+${(mat.priceDeltaPerSqm / 1000).toLocaleString('fa-IR')} هزار ت`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cabinet */}
            <div className="space-y-3 p-5 bg-[#F4EDE2]/30 rounded-2xl border border-[#D4A373]/20">
              <h4 className="font-bold text-[#2C3E35] text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4A373]"></span>
                <span>کابینت و آشپزخانه (Cabinet)</span>
              </h4>
              <div className="space-y-2">
                {MOCK_MATERIALS.filter(m => m.category === 'cabinet').map((mat) => {
                  const isSelected = selectedMaterials.cabinet === mat.id;
                  return (
                    <button
                      key={mat.id}
                      onClick={() => setSelectedMaterials({ ...selectedMaterials, cabinet: mat.id })}
                      className={`w-full p-3 rounded-xl text-start text-xs font-bold transition-all border flex items-center justify-between ${
                        isSelected 
                          ? 'bg-[#2C3E35] text-[#F4EDE2] border-[#2C3E35]' 
                          : 'bg-white text-[#2C3E35] border-[#D4A373]/30 hover:bg-[#F4EDE2]/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border border-black/20" style={{ backgroundColor: mat.colorHex }}></span>
                        <span>{mat.name}</span>
                      </div>
                      <span className="text-[10px] opacity-80">
                        {mat.priceDeltaPerSqm === 0 ? 'پایه' : `+${(mat.priceDeltaPerSqm / 1000).toLocaleString('fa-IR')} هزار ت`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-[#D4A373]/20">
            <button
              onClick={handleSaveProjectChanges}
              className="px-8 py-3.5 bg-[#2C3E35] text-[#F4EDE2] font-extrabold rounded-xl hover:bg-[#D4A373] hover:text-[#2C3E35] transition-colors shadow-sm"
            >
              ذخیره متریال‌های انتخاب شده
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: BUDGET ANALYSIS */}
      {activeTab === 'budget' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#D4A373]/20 space-y-8 animate-fade-in">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h3 className="text-xl font-extrabold text-[#2C3E35]">گزارش ریزهزینه‌ها و تحلیگر بودجه آرک‌فلو</h3>
              <p className="text-xs text-[#2C3E35]/70 mt-1">برآورد قیمت مصالح و دستمزد اجرا بر اساس تورم و بازار ساخت‌وساز ایران.</p>
            </div>
            <div className="px-5 py-2.5 bg-[#F4EDE2] rounded-2xl border border-[#D4A373]/30">
              <span className="text-xs text-[#2C3E35]/70">بودجه مصوب خانواده: </span>
              <span className="font-extrabold text-[#2C3E35]">{(currentProject.budgetToman / 1000000).toLocaleString('fa-IR')} میلیون تومان</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#F4EDE2]/40 rounded-2xl border border-[#D4A373]/30 space-y-2">
              <div className="text-xs font-bold text-[#2C3E35]/70">هزینه مصالح ساختمانی</div>
              <div className="text-2xl font-extrabold text-[#2C3E35]">
                {Math.round(totalEstimatedCost * 0.55 / 1000000).toLocaleString('fa-IR')} میلیون تومان
              </div>
              <p className="text-xs text-[#2C3E35]/60">شامل کف‌پوش، رنگ، کابینت و شیرآلات</p>
            </div>

            <div className="p-6 bg-[#F4EDE2]/40 rounded-2xl border border-[#D4A373]/30 space-y-2">
              <div className="text-xs font-bold text-[#2C3E35]/70">اجرا و نصابان متخصص</div>
              <div className="text-2xl font-extrabold text-[#2C3E35]">
                {Math.round(totalEstimatedCost * 0.30 / 1000000).toLocaleString('fa-IR')} میلیون تومان
              </div>
              <p className="text-xs text-[#2C3E35]/60">تیم‌های تاییدشده آرک‌فلو با ضمانت کیفیت</p>
            </div>

            <div className="p-6 bg-[#F4EDE2]/40 rounded-2xl border border-[#D4A373]/30 space-y-2">
              <div className="text-xs font-bold text-[#2C3E35]/70">طراحی ۳بعدی و نظارت هوشمند</div>
              <div className="text-2xl font-extrabold text-[#2C3E35]">
                {Math.round(totalEstimatedCost * 0.15 / 1000000).toLocaleString('fa-IR')} میلیون تومان
              </div>
              <p className="text-xs text-[#2C3E35]/60">پشتیبانی کامل تا روز تحویل کلید</p>
            </div>
          </div>

          <div className="p-6 bg-[#2C3E35] text-[#F4EDE2] rounded-2xl flex items-center justify-between flex-wrap gap-4">
            <div className="space-y-1">
              <h4 className="font-bold text-base">آماده دریافت پیش‌فاکتور رسمی و اعزام کارشناس؟</h4>
              <p className="text-xs text-[#F4EDE2]/70">قرارداد رسمی اجرای بازسازی با ضمانت قیمت و زمان‌بندی.</p>
            </div>
            <button
              onClick={() => showToast?.('پیش‌فاکتور رسمی آرک‌فلو به ایمیل شما ارسال شد.')}
              className="px-6 py-3 bg-[#D4A373] text-[#2C3E35] font-extrabold rounded-xl hover:bg-white transition-colors text-xs"
            >
              دریافت پیش‌فاکتور رسمی
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: STAGING */}
      {activeTab === 'staging' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#D4A373]/20 space-y-8 animate-fade-in">
          <div>
            <h3 className="text-xl font-extrabold text-[#2C3E35]">استیجینگ مجازی واحدها (مخصوص سازندگان و آرش)</h3>
            <p className="text-xs text-[#2C3E35]/70 mt-1">
              مبلمان کردن واحدهای خام برای جذب سریع‌تر خریدار و بازاریابی ملکی با واقعیت افزوده.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="p-4 bg-[#F4EDE2]/40 rounded-2xl border border-[#D4A373]/30 space-y-2">
                <span className="text-xs font-bold text-[#D4A373]">مینی‌کور و چیدمان هوشمند</span>
                <h4 className="font-extrabold text-base text-[#2C3E35]">چیدمان مبلمان ال، میز ناهارخوری و نورپردازی محیطی</h4>
                <p className="text-xs text-[#2C3E35]/70">
                  با استفاده از الگوریتم استیجینگ آرک‌فلو، فضای خالی واحد کلیدخورده در کمتر از ۳ دقیقه مبلمان کامل می‌شود تا خریدار حس خانه واقعی را تجربه کند.
                </p>
              </div>

              <button
                onClick={() => showToast?.('استیجینگ مجازی واحد با موفقیت روی پلان اعمال شد.')}
                className="w-full py-3.5 bg-[#2C3E35] text-[#F4EDE2] font-extrabold rounded-xl hover:bg-[#D4A373] hover:text-[#2C3E35] transition-colors shadow-sm text-sm"
              >
                شروع استیجینگ مجازی واحد (AI Staging)
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-md aspect-[4/3] bg-gray-100">
              <img
                src={currentProject.spacePhotoUrl || MOCK_STYLES[0].image}
                alt="Staging preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 end-4 bg-[#2C3E35]/90 text-[#F4EDE2] px-3 py-1.5 rounded-lg text-xs font-bold">
                حالت استیجینگ: فعال ✓
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

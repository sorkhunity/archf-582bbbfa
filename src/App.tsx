import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { FamilyPulse } from './components/FamilyPulse';
import { ProjectOnboarding } from './components/ProjectOnboarding';
import { ComparisonDashboard } from './components/ComparisonDashboard';
import { PricingPage } from './components/PricingPage';
import { INITIAL_FAMILY_PULSE, INITIAL_PROJECTS } from './data/seedData';
import { FamilyPulseData, ProjectData } from './types';

export function App() {
  const [route, setRoute] = useState<string>('landing');
  const [activePersona, setActivePersona] = useState<string>('sara');
  const [familyPulse, setFamilyPulse] = useState<FamilyPulseData>(INITIAL_FAMILY_PULSE);
  const [projects, setProjects] = useState<ProjectData[]>(INITIAL_PROJECTS);
  const [currentProject, setCurrentProject] = useState<ProjectData>(INITIAL_PROJECTS[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').trim();
      if (['landing', 'family', 'onboarding', 'dashboard', 'pricing'].includes(hash)) {
        setRoute(hash);
      } else if (!hash || hash === '') {
        setRoute('landing');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (newRoute: string) => {
    window.location.hash = `#/${newRoute}`;
    setRoute(newRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSaveFamilyPulse = (data: FamilyPulseData) => {
    setFamilyPulse(data);
    showToast('پروفایل خانواده (Pulse) و بودجه ریالی با موفقیت ثبت شد.');
    navigateTo('onboarding');
  };

  const handleCreateProject = (project: ProjectData) => {
    const newProj = {
      ...project,
      id: `p-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('fa-IR')
    };
    setProjects([newProj, ...projects]);
    setCurrentProject(newProj);
    showToast('پروژه جدید ایجاد شد. در حال انتقال به داشبورد مقایسه و رندر...');
    navigateTo('dashboard');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F4EDE2] text-[#2C3E35] selection:bg-[#D4A373] selection:text-[#2C3E35]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 start-1/2 -translate-x-1/2 z-50 bg-[#2C3E35] text-[#F4EDE2] px-6 py-3 rounded-2xl shadow-2xl border border-[#D4A373]/40 flex items-center gap-3 animate-bounce">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D4A373] animate-ping"></span>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Global Navbar */}
      <Navbar currentTab={route} onNavigate={navigateTo} activePersona={activePersona} onSelectPersona={setActivePersona} />

      {/* Main View Area */}
      <main className="flex-1">
        {route === 'landing' && <LandingPage onNavigate={navigateTo} />}
        {route === 'family' && (
          <FamilyPulse
            initialData={familyPulse}
            onSave={handleSaveFamilyPulse}
            onNavigate={navigateTo}
          />
        )}
        {route === 'onboarding' && (
          <ProjectOnboarding
            onProjectCreated={handleCreateProject}
            familyBudget={familyPulse.budgetToman}
            onNavigate={navigateTo}
          />
        )}
        {route === 'dashboard' && (
          <ComparisonDashboard
            currentProject={currentProject}
            onSelectProject={setCurrentProject}
            projects={projects}
            onNavigate={navigateTo}
            showToast={showToast}
          />
        )}
        {route === 'pricing' && <PricingPage onNavigate={navigateTo} showToast={showToast} />}
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default App;

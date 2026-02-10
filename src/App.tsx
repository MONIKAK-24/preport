import { useEffect, useState } from 'react';
import { LandingPage } from './components/landing-page';
import { SetupPage } from './components/setup-page';
import { StudyPlanPage } from './components/study-plan-page';
import { ProgressPage } from './components/progress-page';
import { ProfilePage } from './components/profile-page';

export type Page = 'landing' | 'setup' | 'plan' | 'progress' | 'profile';

// ✅ UPDATED: added "plan" field to store AI plan (array or raw string)
export interface StudyPlanData {
  examName: string;
  examDate: string;
  subjects: string[];
  dailyHours: number;
  plan?: any; // quick + flexible (AI returns array or raw string)
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  // ✅ UPDATED: load saved plan from localStorage on app start (refresh-safe)
  const [studyPlanData, setStudyPlanData] = useState<StudyPlanData | null>(() => {
    const saved = localStorage.getItem('preport_plan');
    return saved ? (JSON.parse(saved) as StudyPlanData) : null;
  });

  // ✅ OPTIONAL: if saved plan exists, jump directly to plan page on first load
  useEffect(() => {
    const saved = localStorage.getItem('preport_plan');
    if (saved && currentPage === 'landing') {
      setCurrentPage('plan');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ Clear plan everywhere (state + localStorage)
  const clearPlan = () => {
    localStorage.removeItem('preport_plan');
    setStudyPlanData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {currentPage === 'landing' && (
        <LandingPage onNavigate={setCurrentPage} />
      )}

      {currentPage === 'setup' && (
        <SetupPage
          onNavigate={setCurrentPage}
          onSubmit={setStudyPlanData} // SetupPage already saves to localStorage too
        />
      )}

      {currentPage === 'plan' && (
        <StudyPlanPage
          onNavigate={setCurrentPage}
          planData={studyPlanData}
          onClearPlan={() => {
            clearPlan();
            setCurrentPage('setup');
          }}
        />
      )}

      {currentPage === 'progress' && (
        <ProgressPage
          onNavigate={setCurrentPage}
          planData={studyPlanData}
        />
      )}

      {currentPage === 'profile' && (
        <ProfilePage
          onNavigate={setCurrentPage}
          planData={studyPlanData}
        />
      )}
    </div>
  );
}

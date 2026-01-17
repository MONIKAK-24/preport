import { useState } from 'react';
import { LandingPage } from './components/landing-page';
import { SetupPage } from './components/setup-page';
import { StudyPlanPage } from './components/study-plan-page';
import { ProgressPage } from './components/progress-page';
import { ProfilePage } from './components/profile-page';

export type Page = 'landing' | 'setup' | 'plan' | 'progress' | 'profile';

export interface StudyPlanData {
  examName: string;
  examDate: string;
  subjects: string[];
  dailyHours: number;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [studyPlanData, setStudyPlanData] = useState<StudyPlanData | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {currentPage === 'landing' && (
        <LandingPage onNavigate={setCurrentPage} />
      )}
      {currentPage === 'setup' && (
        <SetupPage 
          onNavigate={setCurrentPage} 
          onSubmit={setStudyPlanData}
        />
      )}
      {currentPage === 'plan' && (
        <StudyPlanPage 
          onNavigate={setCurrentPage}
          planData={studyPlanData}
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

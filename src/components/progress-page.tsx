import { Brain, ChevronLeft, Menu, TrendingUp, Calendar, Clock, Sparkles, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';
import type { Page, StudyPlanData } from '../App';

interface ProgressPageProps {
  onNavigate: (page: Page) => void;
  planData: StudyPlanData | null;
}

export function ProgressPage({ onNavigate, planData }: ProgressPageProps) {
  const [showMenu, setShowMenu] = useState(false);

  if (!planData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No study plan found</p>
          <button
            onClick={() => onNavigate('setup')}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl"
          >
            Create a Plan
          </button>
        </div>
      </div>
    );
  }

  // Mock progress data
  const totalTasks = 24;
  const completedTasks = 16;
  const skippedTasks = 3;
  const pendingTasks = totalTasks - completedTasks - skippedTasks;
  const completionPercentage = Math.round((completedTasks / totalTasks) * 100);

  const today = new Date();
  const examDate = new Date(planData.examDate);
  const daysRemaining = Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('plan')}
                className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-purple-600" />
              </button>
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-xl">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="hidden sm:block text-xl font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  preport
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('plan')}
                className="hidden sm:block px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                Study Plan
              </button>
              <button
                onClick={() => onNavigate('profile')}
                className="hidden sm:block px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                Profile
              </button>
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="sm:hidden p-2 hover:bg-purple-50 rounded-lg transition-colors"
              >
                <Menu className="w-5 h-5 text-purple-600" />
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {showMenu && (
            <div className="sm:hidden mt-4 space-y-2 pb-2">
              <button
                onClick={() => {
                  onNavigate('plan');
                  setShowMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                Study Plan
              </button>
              <button
                onClick={() => {
                  onNavigate('profile');
                  setShowMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                Profile
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Progress & Insights
          </h1>
          <p className="text-gray-600">
            Track your preparation and see how AI adapts your plan
          </p>
        </div>

        {/* Progress Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">Preparation Progress</h2>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Overall Completion</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {completionPercentage}%
              </span>
            </div>
            <div className="h-4 bg-purple-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-green-50 rounded-2xl p-4 border-2 border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Completed</span>
              </div>
              <p className="text-2xl font-bold text-green-600">{completedTasks}</p>
            </div>
            <div className="bg-orange-50 rounded-2xl p-4 border-2 border-orange-200">
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-gray-600">Skipped</span>
              </div>
              <p className="text-2xl font-bold text-orange-600">{skippedTasks}</p>
            </div>
            <div className="bg-purple-50 rounded-2xl p-4 border-2 border-purple-200">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="text-sm text-gray-600">Pending</span>
              </div>
              <p className="text-2xl font-bold text-purple-600">{pendingTasks}</p>
            </div>
          </div>
        </div>

        {/* AI Adaptation Message */}
        <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8 shadow-lg border-2 border-purple-200 mb-6">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-3 rounded-2xl shrink-0">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-purple-900 mb-3">
                AI Adaptation Update
              </h3>
              <p className="text-purple-800 mb-4 leading-relaxed">
                You missed <span className="font-semibold">DBMS - Normalization</span> yesterday. I've rescheduled it for tomorrow morning along with a quick review session. Your plan has been automatically adjusted to ensure you stay on track!
              </p>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-purple-200">
                <p className="text-sm text-purple-700">
                  <span className="font-semibold">Next Action:</span> Focus on Operating Systems today, then we'll cover the rescheduled DBMS topic tomorrow.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-xl">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">This Week's Summary</h2>
          </div>

          <div className="space-y-4">
            {planData.subjects.slice(0, 4).map((subject, index) => (
              <div key={subject} className="flex items-center justify-between p-4 bg-purple-50 rounded-xl border border-purple-200">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-lg flex items-center justify-center text-white font-bold">
                    {subject.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{subject}</p>
                    <p className="text-sm text-gray-600">{Math.floor(Math.random() * 3) + 2} topics covered</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-purple-600">
                    {Math.floor(Math.random() * 4) + 4}h
                  </p>
                  <p className="text-xs text-gray-600">studied</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border-2 border-purple-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-purple-900 mb-1">Total Study Time This Week</p>
                <p className="text-gray-700">You're ahead of schedule by 2 hours! 🎉</p>
              </div>
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {planData.dailyHours * 7}h
              </div>
            </div>
          </div>
        </div>

        {/* Re-plan Button */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Need to Adjust Your Plan?
            </h3>
            <p className="text-gray-600 mb-6">
              Life happens! Let AI regenerate your study plan with your current progress in mind.
            </p>
            <button
              onClick={() => onNavigate('setup')}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-2xl hover:shadow-xl hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Re-plan Using AI
            </button>
          </div>
        </div>

        {/* Exam Countdown */}
        <div className="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl p-6 text-center shadow-xl">
          <p className="text-purple-100 mb-2">Exam in</p>
          <p className="text-5xl font-bold text-white mb-2">{daysRemaining}</p>
          <p className="text-purple-100">days</p>
        </div>
      </div>
    </div>
  );
}
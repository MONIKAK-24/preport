import { Brain, ChevronLeft, User, Calendar, Clock, TrendingUp, Sparkles, BookOpen, Target, Zap, Menu } from 'lucide-react';
import { useState } from 'react';
import type { Page, StudyPlanData } from '../App';

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
  planData: StudyPlanData | null;
}

export function ProfilePage({ onNavigate, planData }: ProfilePageProps) {
  const [showMenu, setShowMenu] = useState(false);
  const studentName = 'Alex Johnson'; // Mock student name

  // Calculate stats
  const today = new Date();
  const examDate = planData ? new Date(planData.examDate) : new Date();
  const daysRemaining = Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const totalStudyHours = 42; // Mock data
  const currentStreak = 7; // Mock data

  const aiSuggestions = [
    {
      icon: Target,
      title: 'Focus more on Operating Systems',
      description: 'You\'ve spent less time on OS compared to other subjects. Consider dedicating 1 extra hour this week.',
      priority: 'high',
    },
    {
      icon: TrendingUp,
      title: 'Great progress on Data Structures!',
      description: 'You\'re ahead of schedule. Keep up the momentum with advanced topics.',
      priority: 'positive',
    },
    {
      icon: Zap,
      title: 'Peak productivity time: 9-11 AM',
      description: 'Based on your completion patterns, you work best in the morning. Schedule difficult topics then.',
      priority: 'medium',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('landing')}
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
                onClick={() => onNavigate('progress')}
                className="hidden sm:block px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                Progress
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
                  onNavigate('progress');
                  setShowMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                Progress
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Profile Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-blue-400 rounded-3xl flex items-center justify-center shrink-0 shadow-lg">
              <User className="w-12 h-12 text-white" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                {studentName}
              </h1>
              <p className="text-gray-600 mb-4">
                {planData ? `Preparing for ${planData.examName}` : 'No active study plan'}
              </p>
              {!planData && (
                <button
                  onClick={() => onNavigate('setup')}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all"
                >
                  Create Study Plan
                </button>
              )}
            </div>
          </div>
        </div>

        {planData && (
          <>
            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {/* Exam Countdown */}
              <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-3xl p-6 shadow-xl text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6" />
                  <h3 className="font-semibold">Exam Countdown</h3>
                </div>
                <div className="text-center">
                  <p className="text-6xl font-bold mb-2">{Math.max(0, daysRemaining)}</p>
                  <p className="text-purple-100">days remaining</p>
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-sm text-purple-100">
                    {new Date(planData.examDate).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              {/* Total Study Hours */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-purple-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-xl">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800">Study Hours</h3>
                </div>
                <div className="text-center">
                  <p className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                    {totalStudyHours}
                  </p>
                  <p className="text-gray-600">hours completed</p>
                </div>
                <div className="mt-4 pt-4 border-t border-purple-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Daily goal:</span>
                    <span className="font-semibold text-purple-600">{planData.dailyHours}h</span>
                  </div>
                </div>
              </div>

              {/* Current Streak */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-purple-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-orange-400 to-red-400 p-2 rounded-xl">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800">Current Streak</h3>
                </div>
                <div className="text-center">
                  <p className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                    {currentStreak}
                  </p>
                  <p className="text-gray-600">days in a row</p>
                </div>
                <div className="mt-4 pt-4 border-t border-purple-100">
                  <p className="text-sm text-center text-gray-600">
                    🔥 Keep it going!
                  </p>
                </div>
              </div>
            </div>

            {/* Subjects Overview */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-xl">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">Your Subjects</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {planData.subjects.map((subject, index) => (
                  <div
                    key={subject}
                    className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-4 border-2 border-purple-200 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-lg flex items-center justify-center text-white font-bold">
                        {subject.charAt(0)}
                      </div>
                      <h3 className="font-semibold text-gray-800">{subject}</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progress:</span>
                        <span className="font-semibold text-purple-600">
                          {Math.floor(Math.random() * 30) + 60}%
                        </span>
                      </div>
                      <div className="h-2 bg-purple-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                          style={{ width: `${Math.floor(Math.random() * 30) + 60}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-xl">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">AI Suggestions</h2>
              </div>
              <div className="space-y-4">
                {aiSuggestions.map((suggestion, index) => {
                  const IconComponent = suggestion.icon;
                  return (
                    <div
                      key={index}
                      className={`rounded-2xl p-6 border-2 ${
                        suggestion.priority === 'high'
                          ? 'bg-orange-50 border-orange-200'
                          : suggestion.priority === 'positive'
                          ? 'bg-green-50 border-green-200'
                          : 'bg-purple-50 border-purple-200'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-xl shrink-0 ${
                            suggestion.priority === 'high'
                              ? 'bg-orange-400'
                              : suggestion.priority === 'positive'
                              ? 'bg-green-400'
                              : 'bg-purple-400'
                          }`}
                        >
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3
                            className={`font-semibold mb-2 ${
                              suggestion.priority === 'high'
                                ? 'text-orange-900'
                                : suggestion.priority === 'positive'
                                ? 'text-green-900'
                                : 'text-purple-900'
                            }`}
                          >
                            {suggestion.title}
                          </h3>
                          <p
                            className={`text-sm ${
                              suggestion.priority === 'high'
                                ? 'text-orange-700'
                                : suggestion.priority === 'positive'
                                ? 'text-green-700'
                                : 'text-purple-700'
                            }`}
                          >
                            {suggestion.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
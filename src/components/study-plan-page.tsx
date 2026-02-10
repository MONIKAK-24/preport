import { useState, useEffect } from 'react';
import {
  Brain,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  ChevronLeft,
  Menu,
} from 'lucide-react';
import type { Page, StudyPlanData } from '../App';

interface SetupPageProps {
  onNavigate: (page: Page) => void;
  planData: StudyPlanData | null;
  onClearPlan: () => void; // ✅ NEW
}

interface Task {
  id: string;
  date: string;
  subject: string;
  topic: string;
  estimatedTime: string;
  status: 'pending' | 'completed' | 'skipped';
  isToday: boolean;
}

const TOPICS_BY_SUBJECT: Record<string, string[]> = {
  Mathematics: ['Calculus', 'Linear Algebra', 'Probability', 'Differential Equations'],
  Physics: ['Mechanics', 'Thermodynamics', 'Electromagnetism', 'Optics'],
  Chemistry: ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry'],
  'Computer Science': ['Programming Basics', 'Object-Oriented Design', 'Algorithms'],
  'Data Structures': ['Arrays & Strings', 'Trees', 'Graphs', 'Hash Tables'],
  Algorithms: ['Sorting', 'Dynamic Programming', 'Greedy Algorithms', 'Divide & Conquer'],
  'Operating Systems': ['Process Management', 'Memory Management', 'File Systems', 'Deadlocks'],
  DBMS: ['SQL Queries', 'Normalization', 'Transactions', 'Indexing'],
  Networks: ['TCP/IP', 'Routing', 'Network Security', 'Application Layer'],
  'Software Engineering': ['SDLC', 'Design Patterns', 'Testing', 'Agile Methodologies'],
  Biology: ['Cell Biology', 'Genetics', 'Ecology', 'Evolution'],
  English: ['Grammar', 'Literature', 'Comprehension', 'Essay Writing'],
  History: ['Ancient History', 'Medieval Period', 'Modern History', 'World Wars'],
};

function toISODate(d: Date) {
  return d.toISOString().split('T')[0];
}

function safeParsePlan(
  plan: any
): Array<{ day?: string; subject?: string; hours?: number; tasks?: string[] }> | null {
  if (!plan) return null;

  if (Array.isArray(plan)) return plan;

  if (typeof plan === 'object' && Array.isArray(plan.plan)) return plan.plan;

  if (typeof plan === 'string') {
    try {
      const parsed = JSON.parse(plan);
      if (Array.isArray(parsed)) return parsed;
      if (parsed && Array.isArray(parsed.plan)) return parsed.plan;
      return null;
    } catch {
      return null;
    }
  }

  return null;
}

function generateTasks(planData: StudyPlanData | null): Task[] {
  if (!planData) return [];

  const today = new Date();

  // ✅ 1) Prefer AI plan if exists (planData.plan)
  const aiPlan = safeParsePlan((planData as any).plan);
  if (aiPlan && aiPlan.length > 0) {
    const tasks: Task[] = [];
    let current = new Date(today);

    aiPlan.forEach((p, idx) => {
      const dateStr = toISODate(current);
      const subject = p.subject || (planData.subjects?.[idx % planData.subjects.length] ?? 'Study');
      const hours =
        typeof p.hours === 'number' ? p.hours : Math.max(1, Math.round(planData.dailyHours / 2));
      const firstTask = p.tasks && p.tasks.length > 0 ? p.tasks[0] : 'Study session';

      tasks.push({
        id: `ai-task-${idx}`,
        date: dateStr,
        subject,
        topic: firstTask,
        estimatedTime: `${hours}h`,
        status: 'pending',
        isToday: idx === 0,
      });

      current.setDate(current.getDate() + 1);
    });

    return tasks;
  }

  // ✅ 2) Fallback: old local generator
  const tasks: Task[] = [];
  const examDate = new Date(planData.examDate);
  const daysUntilExam = Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  let taskId = 0;
  let currentDate = new Date(today);

  for (let day = 0; day < Math.min(daysUntilExam, 30); day++) {
    const subjectIndex = day % planData.subjects.length;
    const subject = planData.subjects[subjectIndex];
    const topics = TOPICS_BY_SUBJECT[subject] || ['Review', 'Practice', 'Mock Test'];
    const topic = topics[Math.floor(day / planData.subjects.length) % topics.length];

    const dateStr = toISODate(currentDate);

    tasks.push({
      id: `task-${taskId++}`,
      date: dateStr,
      subject,
      topic,
      estimatedTime: `${Math.floor(planData.dailyHours / 2 + (day % 2))}h`,
      status: 'pending',
      isToday: day === 0,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return tasks;
}

export function StudyPlanPage({ onNavigate, planData, onClearPlan }: SetupPageProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    setTasks(generateTasks(planData));
  }, [planData]);

  const updateTaskStatus = (taskId: string, status: 'completed' | 'skipped') => {
    setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, status } : task)));
  };

  const completedCount = tasks.filter((t) => t.status === 'completed').length;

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

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('setup')}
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
              {/* ✅ NEW PLAN BUTTON */}
              <button
                onClick={() => {
                  onClearPlan();
                  onNavigate('setup');
                }}
                className="hidden sm:block px-4 py-2 text-purple-600 border border-purple-200 hover:bg-purple-50 rounded-lg transition-colors"
              >
                New Plan
              </button>

              <button
                onClick={() => onNavigate('progress')}
                className="hidden sm:block px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                Progress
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
              {/* ✅ NEW PLAN in mobile menu */}
              <button
                onClick={() => {
                  onClearPlan();
                  onNavigate('setup');
                  setShowMenu(false);
                }}
                className="block w-full text-left px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
              >
                New Plan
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Your AI Study Plan
          </h1>
          <p className="text-gray-600">
            {planData.examName} • {completedCount} of {tasks.length} tasks completed
          </p>
        </div>

        {/* AI Note */}
        <div className="mb-8 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-2xl p-6 flex items-start gap-4">
          <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-xl shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-medium text-purple-900 mb-1">AI Assistant</p>
            <p className="text-purple-700">
              I'll adjust your plan if you miss a task. Just mark it as skipped, and I'll reschedule it automatically!
            </p>
          </div>
        </div>

        {/* Study Plan Cards */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-2 transition-all ${
                task.isToday
                  ? 'border-purple-400 shadow-lg shadow-purple-100'
                  : task.status === 'completed'
                  ? 'border-green-200 bg-green-50/50'
                  : task.status === 'skipped'
                  ? 'border-orange-200 bg-orange-50/50'
                  : 'border-purple-100 hover:border-purple-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Task Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {task.isToday && (
                      <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                        TODAY&apos;S TASK
                      </span>
                    )}
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(task.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        weekday: 'short',
                      })}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {task.estimatedTime}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{task.subject}</h3>
                  <p className="text-gray-600">{task.topic}</p>
                </div>

                {/* Status Buttons */}
                <div className="flex sm:flex-col gap-2 shrink-0">
                  <button
                    onClick={() => updateTaskStatus(task.id, 'completed')}
                    disabled={task.status === 'completed'}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                      task.status === 'completed'
                        ? 'bg-green-500 text-white'
                        : 'bg-white border-2 border-green-300 text-green-600 hover:bg-green-50'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-medium">
                      {task.status === 'completed' ? 'Completed' : 'Complete'}
                    </span>
                  </button>

                  <button
                    onClick={() => updateTaskStatus(task.id, 'skipped')}
                    disabled={task.status === 'skipped'}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                      task.status === 'skipped'
                        ? 'bg-orange-500 text-white'
                        : 'bg-white border-2 border-orange-300 text-orange-600 hover:bg-orange-50'
                    }`}
                  >
                    <XCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{task.status === 'skipped' ? 'Skipped' : 'Skip'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {tasks.length === 0 && (
          <div className="text-center text-gray-600 mt-10">
            No tasks generated yet. Go back and generate your plan.
          </div>
        )}
      </div>
    </div>
  );
}

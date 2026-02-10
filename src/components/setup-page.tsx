import { useState } from 'react';
import { Brain, Clock, ArrowRight, ChevronLeft, X } from 'lucide-react';
import type { Page, StudyPlanData } from '../App';

interface SetupPageProps {
  onNavigate: (page: Page) => void;
  onSubmit: (data: StudyPlanData) => void;
}

const SUBJECT_OPTIONS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Computer Science',
  'Data Structures',
  'Algorithms',
  'Operating Systems',
  'DBMS',
  'Networks',
  'Software Engineering',
  'Biology',
  'English',
  'History',
];

export function SetupPage({ onNavigate, onSubmit }: SetupPageProps) {
  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [dailyHours, setDailyHours] = useState(4);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleSubject = (subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!examName || !examDate || selectedSubjects.length === 0) return;

    setLoading(true);

    try {
      // 🔥 BACKEND AI CALL
      const res = await fetch('http://localhost:5000/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjects: selectedSubjects,
          dailyHours,
          examDate,
        }),
      });

      if (!res.ok) {
        throw new Error('Backend error');
      }

      const data = await res.json();

      // ✅ SAVE TO localStorage (IMPORTANT)
      const savedPlan: StudyPlanData = {
        examName,
        examDate,
        subjects: selectedSubjects,
        dailyHours,
        plan: data.plan ?? data.raw,
      };

      localStorage.setItem('preport_plan', JSON.stringify(savedPlan));

      // ✅ SEND TO APP STATE
      onSubmit(savedPlan);

      // ✅ NAVIGATE TO PLAN PAGE
      onNavigate('plan');
    } catch (err) {
      console.error(err);
      setErrorMsg('AI plan generate aagala. Backend ON irukka nu check pannunga.');

      // Fallback (still allow user to continue)
      const fallbackPlan: StudyPlanData = {
        examName,
        examDate,
        subjects: selectedSubjects,
        dailyHours,
        plan: `Fallback plan: Study ${selectedSubjects.join(', ')} for ${dailyHours}h daily until ${examDate}`,
      };

      localStorage.setItem('preport_plan', JSON.stringify(fallbackPlan));
      onSubmit(fallbackPlan);
      onNavigate('plan');
    } finally {
      setLoading(false);
    }
  };

  const isValid = examName && examDate && selectedSubjects.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Navbar */}
      <nav className="bg-white/70 border-b border-purple-100 p-4 flex items-center gap-3">
        <button
          onClick={() => onNavigate('landing')}
          className="p-1 rounded-lg hover:bg-purple-50"
        >
          <ChevronLeft className="text-purple-600" />
        </button>
        <Brain className="text-purple-600" />
        <span className="font-bold text-purple-600">preport</span>
      </nav>

      {/* Form */}
      <div className="max-w-3xl mx-auto p-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-3xl shadow-xl space-y-6"
        >
          <h1 className="text-3xl font-bold text-center text-purple-600">
            Create Study Plan
          </h1>

          {/* Error message */}
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
              {errorMsg}
            </div>
          )}

          {/* Exam Name */}
          <input
            type="text"
            placeholder="Exam Name"
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
            className="w-full p-3 border rounded-xl"
          />

          {/* Exam Date */}
          <input
            type="date"
            value={examDate}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setExamDate(e.target.value)}
            className="w-full p-3 border rounded-xl"
          />

          {/* Subjects */}
          <div className="flex flex-wrap gap-2">
            {SUBJECT_OPTIONS.map((subject) => (
              <button
                key={subject}
                type="button"
                onClick={() => toggleSubject(subject)}
                className={`px-4 py-2 rounded-xl border ${
                  selectedSubjects.includes(subject)
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                    : 'bg-white text-gray-700 border-purple-200 hover:border-purple-400'
                }`}
              >
                {subject}
                {selectedSubjects.includes(subject) && (
                  <X className="inline w-4 h-4 ml-2" />
                )}
              </button>
            ))}
          </div>

          {/* Daily Hours */}
          <div>
            <label className="block mb-1 font-medium flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-500" />
              Daily Study Hours: {dailyHours}h
            </label>
            <input
              type="range"
              min="1"
              max="12"
              value={dailyHours}
              onChange={(e) => setDailyHours(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!isValid || loading}
            className={`w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 text-white ${
              isValid && !loading
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-xl'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            {loading ? 'Generating…' : 'Generate Study Plan'}
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-center text-sm text-gray-500">
            {loading
              ? 'AI is creating your plan…'
              : 'Select subjects and exam date to generate your plan'}
          </p>
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Brain, Calendar, Clock, ArrowRight, ChevronLeft, X } from 'lucide-react';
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

  const toggleSubject = (subject: string) => {
    setSelectedSubjects(prev =>
      prev.includes(subject)
        ? prev.filter(s => s !== subject)
        : [...prev, subject]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!examName || !examDate || selectedSubjects.length === 0) return;

    // No backend call — just pass data to parent
    onSubmit({
      examName,
      examDate,
      subjects: selectedSubjects,
      dailyHours,
      plan: `Mock plan: Study ${selectedSubjects.join(', ')} for ${dailyHours}h daily until ${examDate}`
    });

    onNavigate('plan');
  };

  const isValid = examName && examDate && selectedSubjects.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Navbar */}
      <nav className="bg-white/70 border-b border-purple-100 p-4 flex items-center gap-3">
        <button onClick={() => onNavigate('landing')}>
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

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isValid}
            className={`w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 text-white ${
              isValid
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-xl'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Generate Study Plan
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

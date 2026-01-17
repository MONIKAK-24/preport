import { Brain, Sparkles, ChevronRight } from 'lucide-react';
import type { Page } from '../App';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/70 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-xl">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                preport
              </span>
            </div>
            <button
              onClick={() => onNavigate('profile')}
              className="hidden sm:block px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
            >
              Dashboard
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-200 shadow-sm">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="text-sm text-purple-700">Powered by Agentic AI</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Plan Smarter.
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Study Better.
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Succeed Faster.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-xl">
              An Agentic AI that plans, tracks, and adapts your study schedule automatically.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('setup')}
                className="group bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-2xl hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                Create My Study Plan
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => {
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 rounded-2xl border-2 border-purple-300 text-purple-600 hover:bg-purple-50 transition-colors"
              >
                How It Works
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-300/30 to-blue-300/30 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-purple-100">
              <img
                src="https://images.unsplash.com/photo-1435527173128-983b87201f4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBjYWxlbmRhciUyMHBsYW5uaW5nfGVufDF8fHx8MTc2ODU3NzM4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="AI Study Planning"
                className="w-full h-auto rounded-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl border border-purple-100 flex items-center gap-3">
                <div className="bg-gradient-to-br from-purple-400 to-blue-400 p-2 rounded-lg">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">AI Planning</p>
                  <p className="font-semibold text-purple-600">Auto-adjusting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Three simple steps to supercharge your exam preparation
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              title: 'Tell Us Your Goals',
              description: 'Enter your exam details, subjects, and available study time.',
              icon: '📝',
            },
            {
              step: '2',
              title: 'AI Creates Your Plan',
              description: 'Our intelligent agent generates a personalized day-by-day study schedule.',
              icon: '🤖',
            },
            {
              step: '3',
              title: 'Track & Adapt',
              description: 'Mark tasks complete or skip them. AI automatically adjusts your plan.',
              icon: '📊',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-purple-100 hover:shadow-xl transition-shadow"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <div className="inline-block bg-gradient-to-br from-purple-100 to-blue-100 text-purple-600 px-4 py-1 rounded-full mb-4">
                Step {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Study Routine?
          </h2>
          <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students who are studying smarter with AI
          </p>
          <button
            onClick={() => onNavigate('setup')}
            className="bg-white text-purple-600 px-8 py-4 rounded-2xl hover:shadow-xl hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            Get Started Free
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
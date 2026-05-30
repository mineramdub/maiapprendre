import { BookOpen, Clock, Zap, ChevronRight, Stethoscope } from 'lucide-react'
import { CASES, CATEGORY_COLORS, DIFFICULTY_COLORS } from '../data/cases'

export default function HomeScreen({ onStart }) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center flex-shrink-0">
            <Stethoscope size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-slate-900 leading-none">MaiApprendre</h1>
            <p className="text-xs text-slate-500 mt-0.5">Situations cliniques en sage-femme</p>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-teal-600 to-teal-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <p className="text-teal-200 text-sm font-medium tracking-wide uppercase mb-2">Apprentissage par cas cliniques</p>
          <h2 className="text-2xl sm:text-4xl font-bold leading-tight mb-3">
            Entraîne-toi sur des<br className="hidden sm:block" /> situations réelles
          </h2>
          <p className="text-teal-100 text-sm sm:text-base max-w-lg leading-relaxed">
            5 cas cliniques couvrant le suivi de grossesse, les pathologies obstétricales, l'accouchement et les urgences. Questions guidées, corrections détaillées.
          </p>
          <div className="flex flex-wrap gap-4 mt-6 text-sm text-teal-100">
            <span className="flex items-center gap-1.5"><BookOpen size={14} />{CASES.length} cas disponibles</span>
            <span className="flex items-center gap-1.5"><Clock size={14} />10 à 20 min / cas</span>
            <span className="flex items-center gap-1.5"><Zap size={14} />Corrections immédiates</span>
          </div>
        </div>
      </div>

      {/* Cases grid */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Tous les cas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CASES.map(c => {
            const cat = CATEGORY_COLORS[c.categoryColor]
            const diff = DIFFICULTY_COLORS[c.difficulty]
            const questionCount = c.steps.filter(s => s.type === 'question').length
            return (
              <button
                key={c.id}
                onClick={() => onStart(c)}
                className="bg-white rounded-2xl border border-slate-200 p-5 text-left hover:shadow-md hover:border-slate-300 transition-all duration-200 group"
              >
                {/* Category badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cat.badge}`}>
                    {c.category}
                  </span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${diff}`}>
                    {c.difficulty}
                  </span>
                </div>

                {/* Title */}
                <h4 className="font-semibold text-slate-900 text-sm leading-snug mb-1">{c.title}</h4>
                <p className="text-xs text-slate-500 font-medium mb-2">{c.subtitle}</p>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{c.description}</p>

                {/* Footer */}
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Clock size={11} />{c.duration}</span>
                    <span className="flex items-center gap-1"><Zap size={11} />{c.maxXP} XP</span>
                    <span>{questionCount} questions</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-300 group-hover:text-teal-600 transition-colors" />
                </div>
              </button>
            )
          })}
        </div>
      </main>
    </div>
  )
}

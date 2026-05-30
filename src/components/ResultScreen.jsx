import { CheckCircle, XCircle, Award, RotateCcw, Home } from 'lucide-react'
import { CATEGORY_COLORS } from '../data/cases'

export default function ResultScreen({ caseData, score, answers, onBack }) {
  const questions = caseData.steps.filter(s => s.type === 'question')
  const correctCount = answers.filter(a => a.correct).length
  const totalQuestions = questions.length
  const pct = Math.round((correctCount / totalQuestions) * 100)
  const cat = CATEGORY_COLORS[caseData.categoryColor]

  let verdict, verdictColor, verdictBg
  if (pct >= 80) {
    verdict = 'Excellent travail !'
    verdictColor = 'text-emerald-700'
    verdictBg = 'bg-emerald-50 border-emerald-200'
  } else if (pct >= 60) {
    verdict = 'Bon début, continue !'
    verdictColor = 'text-amber-700'
    verdictBg = 'bg-amber-50 border-amber-200'
  } else {
    verdict = 'À revoir — relis les explications'
    verdictColor = 'text-rose-700'
    verdictBg = 'bg-rose-50 border-rose-200'
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Score card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-5 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-50 mb-4">
            <Award size={32} className="text-teal-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-1">{score} XP</h2>
          <p className="text-slate-500 text-sm mb-4">{caseData.maxXP} XP possibles</p>

          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-5xl font-bold text-slate-900">{pct}%</span>
          </div>
          <p className="text-sm text-slate-500">{correctCount}/{totalQuestions} bonnes réponses</p>

          {/* Progress bar */}
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden mt-4 mb-4">
            <div
              className={`h-full rounded-full transition-all duration-700 ${pct >= 80 ? 'bg-emerald-500' : pct >= 60 ? 'bg-amber-500' : 'bg-rose-500'}`}
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold ${verdictBg} ${verdictColor}`}>
            {verdict}
          </div>
        </div>

        {/* Question recap */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Récapitulatif</h3>
          <div className="space-y-3">
            {questions.map((q, i) => {
              const ans = answers[i]
              const isCorrect = ans?.correct
              return (
                <div key={q.id} className={`flex items-start gap-3 p-3 rounded-xl ${isCorrect ? 'bg-emerald-50' : 'bg-red-50'}`}>
                  {isCorrect
                    ? <CheckCircle size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                    : <XCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />}
                  <div className="min-w-0">
                    <p className="text-sm text-slate-800 leading-snug">{q.question}</p>
                    {!isCorrect && (
                      <p className="text-xs text-slate-500 mt-1">
                        Bonne réponse : <span className="font-medium text-slate-700">{q.options.find(o => o.correct)?.text}</span>
                      </p>
                    )}
                  </div>
                  <span className="ml-auto text-xs font-semibold text-teal-600 flex-shrink-0">
                    {isCorrect ? `+${q.xp || 0}` : '0'} XP
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-50 transition-colors text-sm"
          >
            <RotateCcw size={14} /> Recommencer
          </button>
          <button
            onClick={onBack}
            className="flex-1 flex items-center justify-center gap-2 bg-teal-600 text-white font-semibold py-3 rounded-xl hover:bg-teal-700 transition-colors text-sm"
          >
            <Home size={14} /> Tous les cas
          </button>
        </div>
      </div>
    </div>
  )
}

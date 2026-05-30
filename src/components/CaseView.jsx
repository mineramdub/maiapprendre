import { useState } from 'react'
import { ArrowLeft, CheckCircle, XCircle, ChevronRight, BookOpen } from 'lucide-react'
import { CATEGORY_COLORS } from '../data/cases'
import ResultScreen from './ResultScreen'

function parseText(text) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>
    }
    return part
  })
}

function NarrativeStep({ step, onNext }) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={15} className="text-teal-600" />
          <span className="text-xs font-semibold text-teal-600 uppercase tracking-wide">{step.title}</span>
        </div>
        <div className="prose prose-sm text-slate-700 leading-relaxed space-y-3">
          {step.text.split('\n\n').map((para, i) => (
            <p key={i}>{parseText(para)}</p>
          ))}
        </div>
      </div>
      <button
        onClick={onNext}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
      >
        Continuer <ChevronRight size={16} />
      </button>
    </div>
  )
}

function QuestionStep({ step, onNext, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)

  function choose(opt) {
    if (revealed) return
    setSelected(opt.id)
    setRevealed(true)
    onAnswer(opt.correct)
  }

  const correct = step.options.find(o => o.correct)

  return (
    <div className="flex-1 flex flex-col gap-4">
      {/* Context */}
      {step.context && (
        <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
          <p className="text-sm text-blue-800 leading-relaxed">{step.context}</p>
        </div>
      )}

      {/* Question */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <p className="font-semibold text-slate-900 leading-snug">{step.question}</p>
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {step.options.map(opt => {
          const isSelected = selected === opt.id
          const isCorrect = opt.correct
          let style = 'bg-white border-slate-200 text-slate-800 hover:border-teal-300 hover:bg-teal-50'

          if (revealed) {
            if (isCorrect) style = 'bg-emerald-50 border-emerald-400 text-emerald-900'
            else if (isSelected && !isCorrect) style = 'bg-red-50 border-red-400 text-red-900'
            else style = 'bg-white border-slate-200 text-slate-400'
          }

          return (
            <button
              key={opt.id}
              onClick={() => choose(opt)}
              disabled={revealed}
              className={`w-full text-left border rounded-xl px-4 py-3.5 flex items-start gap-3 transition-all duration-150 ${style} ${!revealed ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <span className={`w-6 h-6 rounded-full border flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5
                ${revealed && isCorrect ? 'border-emerald-500 bg-emerald-500 text-white' :
                  revealed && isSelected && !isCorrect ? 'border-red-500 bg-red-500 text-white' :
                  'border-slate-300 text-slate-500'}`}>
                {opt.id.toUpperCase()}
              </span>
              <span className="text-sm leading-relaxed">{opt.text}</span>
              {revealed && isCorrect && <CheckCircle size={16} className="ml-auto flex-shrink-0 text-emerald-500 mt-0.5" />}
              {revealed && isSelected && !isCorrect && <XCircle size={16} className="ml-auto flex-shrink-0 text-red-500 mt-0.5" />}
            </button>
          )
        })}
      </div>

      {/* Explanation */}
      {revealed && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Explication</p>
          <p className="text-sm text-slate-700 leading-relaxed">{step.explanation}</p>
          {step.xp && (
            <p className="text-xs font-semibold text-teal-600 mt-2">+{step.xp} XP</p>
          )}
        </div>
      )}

      {revealed && (
        <button
          onClick={onNext}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          Question suivante <ChevronRight size={16} />
        </button>
      )}
    </div>
  )
}

export default function CaseView({ caseData, onBack }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [answers, setAnswers] = useState([]) // [{correct: bool, xp: number}]

  const cat = CATEGORY_COLORS[caseData.categoryColor]
  const totalSteps = caseData.steps.length
  const currentStep = caseData.steps[stepIndex]

  function handleAnswer(isCorrect) {
    const xp = isCorrect ? (currentStep.xp || 0) : 0
    setAnswers(prev => [...prev, { correct: isCorrect, xp }])
    setScore(prev => prev + xp)
  }

  function handleNext() {
    if (stepIndex + 1 >= totalSteps) {
      setDone(true)
    } else {
      setStepIndex(i => i + 1)
    }
  }

  if (done) {
    return <ResultScreen caseData={caseData} score={score} answers={answers} onBack={onBack} />
  }

  const questionSteps = caseData.steps.filter(s => s.type === 'question')
  const currentQuestionIndex = caseData.steps.slice(0, stepIndex + 1).filter(s => s.type === 'question').length
  const totalQuestions = questionSteps.length
  const progress = ((stepIndex) / totalSteps) * 100

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={onBack} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
              <ArrowLeft size={16} className="text-slate-600" />
            </button>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 truncate">{caseData.title}</p>
              <h2 className="text-sm font-semibold text-slate-900 truncate">{caseData.subtitle}</h2>
            </div>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cat.badge}`}>
              {currentStep.type === 'question'
                ? `Q ${currentQuestionIndex}/${totalQuestions}`
                : 'Lecture'}
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6 flex flex-col">
        {currentStep.type === 'narrative' ? (
          <NarrativeStep step={currentStep} onNext={handleNext} />
        ) : (
          <QuestionStep
            key={stepIndex}
            step={currentStep}
            onNext={handleNext}
            onAnswer={handleAnswer}
          />
        )}
      </main>
    </div>
  )
}

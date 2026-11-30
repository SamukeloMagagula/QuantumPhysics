import { useState } from 'react';
import type { Question } from '../types';
import { PASS_THRESHOLD, recordQuizAttempt } from '../lib/progress';
import GlassPanel from './GlassPanel';

type QuizRunnerProps = {
  moduleId: string;
  questions: Question[];
  onPassed: () => void;
};

export default function QuizRunner({ moduleId, questions, onPassed }: QuizRunnerProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{ correct: number; ratio: number; passed: boolean } | null>(null);

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  function handleSubmit() {
    const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const ratio = correct / questions.length;
    const passed = ratio >= PASS_THRESHOLD;
    recordQuizAttempt(moduleId, ratio);
    setResult({ correct, ratio, passed });
    setSubmitted(true);
    if (passed) onPassed();
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
    setResult(null);
  }

  return (
    <GlassPanel className="flex flex-col gap-6 p-6">
      <div>
        <div className="label-mono mb-1">Module quiz</div>
        <h3 className="font-display text-xl">Check your understanding</h3>
        <p className="text-sm text-ink-3">Score {Math.round(PASS_THRESHOLD * 100)}% or higher to pass and unlock your certificate.</p>
      </div>

      {questions.map((q, qi) => {
        const chosen = answers[q.id];
        return (
          <div key={q.id} className="flex flex-col gap-3">
            <p className="font-medium text-ink-1">
              {qi + 1}. {q.prompt}
            </p>
            <div className="flex flex-col gap-2">
              {q.choices.map((choice, ci) => {
                const isChosen = chosen === ci;
                const isCorrect = ci === q.correctIndex;
                let stateClasses = 'border-white/10 hover:border-white/25';
                if (submitted) {
                  if (isCorrect) stateClasses = 'border-ok/50 bg-ok/10';
                  else if (isChosen) stateClasses = 'border-danger/50 bg-danger/10';
                } else if (isChosen) {
                  stateClasses = 'border-accent/50 bg-accent/10';
                }
                return (
                  <button
                    key={ci}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: ci }))}
                    className={`rounded-xl border px-4 py-2.5 text-left text-sm text-ink-2 transition-[transform,background-color,border-color] enabled:hover:-translate-y-0.5 ${stateClasses} disabled:cursor-default`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
            {submitted && q.explanation && (
              <p className="text-xs text-ink-3">{q.explanation}</p>
            )}
          </div>
        );
      })}

      {!submitted ? (
        <button type="button" className="btn-primary self-start" disabled={!allAnswered} onClick={handleSubmit}>
          Submit quiz
        </button>
      ) : (
        <div className="flex flex-col gap-3">
          <GlassPanel className={`p-4 ${result?.passed ? 'border-ok/30' : 'border-danger/30'}`}>
            <p className="font-medium text-ink-1">
              {result?.correct} / {questions.length} correct ({Math.round((result?.ratio ?? 0) * 100)}%)
            </p>
            <p className="text-sm text-ink-3">
              {result?.passed
                ? 'You passed! Your certificate is ready below.'
                : `You need ${Math.round(PASS_THRESHOLD * 100)}% to pass. Review the explanations above and try again.`}
            </p>
          </GlassPanel>
          {!result?.passed && (
            <button type="button" className="btn-ghost self-start" onClick={handleRetry}>
              Retry quiz
            </button>
          )}
        </div>
      )}
    </GlassPanel>
  );
}

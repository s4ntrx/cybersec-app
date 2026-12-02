"use client";

import { CircleCheck, CircleX, RotateCcw } from "lucide-react";
import { useState } from "react";
import { btnPrimary, btnSecondary } from "@/lib/ui";

export default function Quiz({ questions }) {
  const [picked, setPicked] = useState({});
  const [checked, setChecked] = useState({});
  const answered = Object.keys(checked).length;
  const correct = questions.filter((q) => checked[q.id] && picked[q.id] === q.correctId).length;

  const reset = () => {
    setPicked({});
    setChecked({});
  };

  return (
    <div className="space-y-6">
      {questions.map((question, number) => {
        const done = Boolean(checked[question.id]);
        return (
          <fieldset key={question.id} className="space-y-3" disabled={done}>
            <legend className="text-sm font-semibold text-heading"><span className="mr-2 text-muted">{number + 1}.</span>{question.prompt}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {question.options.map((option) => {
                const isPicked = picked[question.id] === option.id;
                const isRight = done && option.id === question.correctId;
                const isWrong = done && isPicked && !isRight;
                const tone = isRight ? "border-ok/40 bg-ok-soft" : isWrong ? "border-danger/40 bg-danger-soft" : isPicked ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-brand/40";
                return (
                  <label key={option.id} className={`flex cursor-pointer items-start gap-3 rounded-md border px-3 py-2.5 text-sm transition-colors ${tone} ${done ? "cursor-default" : ""}`}>
                    <input
                      type="radio"
                      name={question.id}
                      value={option.id}
                      checked={isPicked}
                      onChange={() => setPicked((p) => ({ ...p, [question.id]: option.id }))}
                      className="mt-0.5 size-4 accent-brand"
                    />
                    <span className="flex-1 break-words">{option.text}</span>
                    {isRight && <CircleCheck className="size-4 shrink-0 text-ok" aria-label="Correct answer" />}
                    {isWrong && <CircleX className="size-4 shrink-0 text-danger" aria-label="Your answer was incorrect" />}
                  </label>
                );
              })}
            </div>
            <div aria-live="polite" className="min-h-5 text-sm">
              {done ? (
                <p className={picked[question.id] === question.correctId ? "text-ok" : "text-danger"}>
                  <span className="font-semibold">{picked[question.id] === question.correctId ? "Correct. " : "Not quite. "}</span>
                  <span className="text-ink">{question.explanation}</span>
                </p>
              ) : (
                <button type="button" disabled={!picked[question.id]} onClick={() => setChecked((c) => ({ ...c, [question.id]: true }))} className={`${btnPrimary} !py-2 disabled:cursor-not-allowed disabled:opacity-50`}>
                  Check answer
                </button>
              )}
            </div>
          </fieldset>
        );
      })}
      {answered === questions.length && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-line bg-canvas px-4 py-3" aria-live="polite">
          <p className="text-sm font-semibold text-heading">You answered {correct} of {questions.length} correctly.</p>
          <button type="button" onClick={reset} className={`${btnSecondary} !py-2`}><RotateCcw className="size-4" aria-hidden="true" /> Try again</button>
        </div>
      )}
    </div>
  );
}

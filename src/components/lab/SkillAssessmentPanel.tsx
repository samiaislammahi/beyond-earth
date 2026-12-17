"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, GraduationCap, RotateCcw, XCircle } from "lucide-react";
import { QUIZ_QUESTIONS, type QuizQuestion } from "@/data/learning-lab";
import { createClient } from "@/lib/supabase/client";

type CategoryFilter = "All" | QuizQuestion["category"];

interface SavedAttempt {
  id: string;
  category: string;
  score: number;
  total_questions: number;
  percentage: number;
  created_at: string;
}

export function SkillAssessmentPanel() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [history, setHistory] = useState<SavedAttempt[]>([]);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const filteredQuestions =
    category === "All"
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.category === category);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    let active = true;

    async function syncAttempts() {
      if (!supabase) return;
      const { data } = await supabase.auth.getUser();
      const uid = data.user?.id ?? null;
      if (!active) return;
      setUserId(uid);
      if (uid) {
        const { data: rows } = await supabase
          .from("quiz_attempts")
          .select("id, category, score, total_questions, percentage, created_at")
          .order("created_at", { ascending: false })
          .limit(6);

        if (active && rows) setHistory(rows as SavedAttempt[]);
      } else {
        setHistory([]);
      }
    }

    syncAttempts();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      syncAttempts();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const answeredCount = filteredQuestions.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;

  const score = filteredQuestions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const percentage =
    filteredQuestions.length > 0
      ? Math.round((score / filteredQuestions.length) * 100)
      : 0;

  async function handleSubmitQuiz() {
    if (answeredCount < filteredQuestions.length) {
      const remaining = filteredQuestions.length - answeredCount;
      setStatusNote(
        `Please answer all ${filteredQuestions.length} questions before grading (${remaining} remaining).`
      );
      return;
    }

    setSubmitted(true);
    setStatusNote(null);

    const supabase = createClient();
    if (supabase && userId) {
      const { data: inserted, error } = await supabase
        .from("quiz_attempts")
        .insert({
          user_id: userId,
          module_slug: "virtual-lab-assessment",
          category,
          score,
          total_questions: filteredQuestions.length,
          answers_json: selectedAnswers,
        })
        .select("id, category, score, total_questions, percentage, created_at")
        .single();

      if (!error && inserted) {
        setHistory((prev) => [inserted as SavedAttempt, ...prev.slice(0, 5)]);
        setStatusNote("Quiz score saved to your learning progress history.");
      }
    } else {
      setStatusNote(
        "Score evaluated locally. Sign in to record progress across sessions."
      );
    }
  }

  function handleReset() {
    setSelectedAnswers({});
    setSubmitted(false);
    setStatusNote(null);
  }

  return (
    <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3B82F6]/20 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            5. Knowledge & Skill Assessment
          </span>
          <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">
            Space Textiles & Materials Knowledge Quiz
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Covers MCQ Quiz, Scientific Challenges, Textile Engineering
            Questions, and Space Materials Knowledge Test.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#3B82F6]/25 bg-[#050B18] px-3.5 py-2 text-xs text-[#94A3B8]">
          <Award className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <span>Verified Course Certificates — Planned Future Feature</span>
        </div>
      </div>

      {/* Category Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              "All",
              "Textile Engineering",
              "Space Materials",
              "Spacesuit Systems",
              "Scientific Challenges",
            ] as const
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                handleReset();
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-[#3B82F6] text-[#F1F5F9]"
                  : "border border-[#3B82F6]/25 bg-[#050B18] text-[#94A3B8] hover:text-[#F1F5F9]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono text-[#22D3EE]">
          Answered: {answeredCount} / {filteredQuestions.length}
        </span>
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {filteredQuestions.map((q, qIdx) => {
          const chosen = selectedAnswers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-[#3B82F6]/20 bg-[#050B18]/80 p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                  Question {qIdx + 1} · {q.category}
                </span>
                {submitted && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold">
                    {chosen === q.correctIndex ? (
                      <span className="text-[#22D3EE] inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                      </span>
                    ) : (
                      <span className="text-red-400 inline-flex items-center gap-1">
                        <XCircle className="h-3.5 w-3.5" /> Review Answer
                      </span>
                    )}
                  </span>
                )}
              </div>

              <p className="font-display text-base font-semibold text-[#F1F5F9]">
                {q.question}
              </p>

              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = chosen === optIdx;
                  const isRight = q.correctIndex === optIdx;

                  let styleClass =
                    "border-[#3B82F6]/25 bg-[#0E1A33]/70 text-[#94A3B8] hover:text-[#F1F5F9]";
                  if (submitted) {
                    if (isRight) {
                      styleClass =
                        "border-[#22D3EE] bg-[#22D3EE]/15 text-[#F1F5F9]";
                    } else if (isPicked && !isRight) {
                      styleClass =
                        "border-red-400/70 bg-red-500/10 text-red-200";
                    }
                  } else if (isPicked) {
                    styleClass =
                      "border-[#22D3EE] bg-[#3B82F6]/25 text-[#F1F5F9]";
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [q.id]: optIdx,
                        }))
                      }
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all ${styleClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="text-xs leading-relaxed text-[#94A3B8] border-t border-[#3B82F6]/15 pt-2.5">
                  <strong className="text-[#22D3EE]">Explanation: </strong>
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Actions & Score Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-5">
        {submitted ? (
          <div className="space-y-1">
            <p className="font-display text-xl font-bold text-[#F1F5F9]">
              Your Score:{" "}
              <span className="text-[#22D3EE]">
                {score} / {filteredQuestions.length} ({percentage}%)
              </span>
            </p>
            {statusNote && (
              <p className="text-xs text-[#94A3B8]">
                {statusNote}{" "}
                {!userId && (
                  <Link href="/auth?next=/virtual-lab" className="text-[#22D3EE] underline">
                    Sign in
                  </Link>
                )}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            <p className="text-sm text-[#94A3B8]">
              Select your answers above and submit to see your score and
              scientific explanations.
            </p>
            {statusNote && (
              <p className="text-xs text-amber-300">{statusNote}</p>
            )}
          </div>
        )}

        <div className="flex items-center gap-3">
          {submitted ? (
            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              Retake Quiz
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="btn-highlight rounded-xl px-6 py-2.5 text-sm"
            >
              Grade Quiz
            </button>
          )}
        </div>
      </div>

      {/* Learning Progress History */}
      {history.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            Recent Recorded Progress
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {history.map((h) => (
              <div
                key={h.id}
                className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-3.5 text-xs"
              >
                <p className="font-semibold text-[#F1F5F9]">{h.category}</p>
                <p className="mt-1 font-mono text-sm font-bold text-[#22D3EE]">
                  {h.score}/{h.total_questions} ({h.percentage}%)
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

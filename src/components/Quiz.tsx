import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { track } from "../lib/analytics";
import { applyValues, sanitize, shareUrl } from "../lib/assumption-state";
import { QUESTIONS, nearestSet, setName, valuesOf, type Answers, type QuizSet } from "../lib/quiz";
import "./onboarding.css";
import "./choices.css";
import "./quiz.css";

// The rankings' code and data load only for a result: opening the quiz never waits for them.
const QuizTop = lazy(() => import("./QuizTop"));

/** The values quiz: five questions, one screen each, that set five of the shared assumptions (src/lib/quiz.ts),
 * then the set nearest the answers and the charities that do most on them, with a link to share. Opened
 * from the home page's dek and the first-visit values screen (any [data-quiz-open] button), or by a link to
 * /#quiz. The answers replace the visitor's values, every other slider back at its default, so the
 * rankings behind it are the result's. */
export default function Quiz() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<QuizSet | null>(null);
  const [shared, setShared] = useState<"copied" | "shared" | null>(null);

  useEffect(() => {
    const open = (from: string) => {
      const d = dialog.current;
      if (!d || d.open) return;
      setStep(0);
      setAnswers({});
      setResult(null);
      setShared(null);
      d.showModal();
      d.querySelector<HTMLElement>("#quiz-title")?.focus();
      track("quiz_open", { key: from });
    };
    const click = (e: MouseEvent) => {
      const b = (e.target as Element | null)?.closest?.("[data-quiz-open]") as HTMLElement | null;
      if (!b) return;
      e.preventDefault();
      open(b.dataset.quizOpen || "link");
    };
    document.addEventListener("click", click);
    // A link to /#quiz (a shared result's "Take the quiz"), unless the first-visit screen is up.
    if (location.hash === "#quiz" && !document.querySelector("dialog.onboarding[open]")) open("link");
    return () => document.removeEventListener("click", click);
  }, []);

  // Each screen's title takes focus, so a screen reader reads the next question and the button just
  // pressed (gone with its screen) doesn't leave focus nowhere.
  useEffect(() => {
    if (dialog.current?.open) dialog.current.querySelector<HTMLElement>("#quiz-title")?.focus();
  }, [step]);

  const answer = (qid: string, oid: string) => {
    const next = { ...answers, [qid]: oid };
    setAnswers(next);
    track("quiz_answer", { key: qid, detail: oid });
    if (step < QUESTIONS.length - 1) return setStep(step + 1);
    const set = nearestSet(next);
    applyValues(valuesOf(next));
    setResult(set);
    setStep(QUESTIONS.length);
    track("quiz_result", { key: set.id });
  };

  const share = async () => {
    if (!result) return;
    // The set's page carries its card image; the values ride in the address, as any share link's do.
    const url = shareUrl(`${location.origin}/quiz/${result.id}?src=quiz`, sanitize(valuesOf(answers)), { explicitDefault: true });
    const text = `My values sit closest to ${setName(result)}. Five questions, then the charities that do most on your values:`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "charityevals values quiz", text, url });
        track("quiz_share", { key: result.id, detail: "native" });
        setShared("shared");
      } catch {
        /* the visitor closed the share sheet */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      track("quiz_share", { key: result.id, detail: "copy" });
      setShared("copied");
    } catch {
      /* no clipboard access */
    }
  };

  const close = () => {
    dialog.current?.close();
    if (location.hash === "#quiz") history.replaceState(history.state, "", location.pathname + location.search);
  };

  const q = QUESTIONS[step];
  return (
    <dialog ref={dialog} className="quiz" aria-labelledby="quiz-title" onClose={close}>
      <div className="onboarding-body">
        {q ? (
          <>
            <p className="quiz-step small muted">Question {step + 1} of {QUESTIONS.length}</p>
            <h2 id="quiz-title" tabIndex={-1}>{q.prompt}</h2>
            {q.note && <p className="quiz-note">{q.note}</p>}
            <div className="choices quiz-options" role="group" aria-labelledby="quiz-title">
              {q.options.map((o) => (
                <button key={o.id} type="button" className="choice" aria-pressed={answers[q.id] === o.id} onClick={() => answer(q.id, o.id)}>
                  <strong>{o.label}</strong>
                </button>
              ))}
            </div>
          </>
        ) : result ? (
          <>
            <h2 id="quiz-title" tabIndex={-1}>Your values sit closest to {setName(result)}.</h2>
            <p className="quiz-note">{result.about}</p>
            <Suspense fallback={<p className="quiz-top muted">Working out the rankings on these values…</p>}>
              <QuizTop lead="On your values" />
            </Suspense>
            <p className="quiz-after small">
              The rankings now use your answers. Every value is in Your values, to change one by one.
            </p>
          </>
        ) : null}
      </div>
      <div className="onboarding-actions">
        {q ? (
          <>
            {step > 0 ? (
              <button type="button" className="onboarding-back" onClick={() => setStep(step - 1)}>Back</button>
            ) : (
              <button type="button" className="onboarding-back" onClick={close}>Close</button>
            )}
          </>
        ) : (
          <>
            <button type="button" className="onboarding-back" onClick={share}>
              {shared === "copied" ? "Link copied" : shared === "shared" ? "Shared" : "Share"}
            </button>
            <button type="button" className="onboarding-next" onClick={close}>See the rankings</button>
          </>
        )}
      </div>
    </dialog>
  );
}

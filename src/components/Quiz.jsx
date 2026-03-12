import { useState } from 'react';
import styles from './Quiz.module.css';

const LABELS = ['A', 'B', 'C', 'D'];

export default function Quiz({ session, onFinish }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null); // current Q selected option
  const [allAnswers, setAllAnswers] = useState([]); // { q, chosen, correct, explanation }
  const [revealed, setRevealed] = useState(false);

  const question = session.questions[current];
  const total = session.questions.length;
  const isLast = current === total - 1;

  function handleSelect(opt) {
    if (revealed) return; // already answered
    setSelected(opt);
    setRevealed(true);
  }

  function handleNext() {
    const entry = {
      q: question.q,
      options: question.options,
      chosen: selected,
      correct: question.answer,
      explanation: question.explanation,
      isCorrect: selected === question.answer,
      skipped: selected === null,
    };

    const newAnswers = [...allAnswers, entry];

    if (isLast) {
      onFinish(newAnswers);
    } else {
      setAllAnswers(newAnswers);
      setCurrent(c => c + 1);
      setSelected(null);
      setRevealed(false);
    }
  }

  function handleSkip() {
    const entry = {
      q: question.q,
      options: question.options,
      chosen: null,
      correct: question.answer,
      explanation: question.explanation,
      isCorrect: false,
      skipped: true,
    };
    const newAnswers = [...allAnswers, entry];
    if (isLast) {
      onFinish(newAnswers);
    } else {
      setAllAnswers(newAnswers);
      setCurrent(c => c + 1);
      setSelected(null);
      setRevealed(false);
    }
  }

  function getOptClass(opt) {
    if (!revealed) {
      return selected === opt ? styles.optSelected : styles.opt;
    }
    if (opt === question.answer) return styles.optCorrect;
    if (opt === selected && opt !== question.answer) return styles.optWrong;
    return styles.optDim;
  }

  const progressPct = Math.round((current / total) * 100);

  return (
    <div className={styles.wrap}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.topicTag}>{session.topic}</div>
        <div className={styles.counter}>{current + 1} / {total}</div>
      </div>

      {/* Progress bar */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
      </div>

      {/* Question card */}
      <div className={styles.card}>
        <div className={styles.qLabel}>Question {current + 1}</div>
        <p className={styles.qText}>{question.q}</p>

        <div className={styles.options}>
          {question.options.map((opt, i) => (
            <button
              key={opt}
              className={getOptClass(opt)}
              onClick={() => handleSelect(opt)}
              disabled={revealed}
            >
              <span className={styles.optLabel}>{LABELS[i]}</span>
              <span className={styles.optText}>{opt}</span>
              {revealed && opt === question.answer && (
                <span className={styles.tick}>✓</span>
              )}
              {revealed && opt === selected && opt !== question.answer && (
                <span className={styles.cross}>✗</span>
              )}
            </button>
          ))}
        </div>

        {/* Explanation */}
        {revealed && (
          <div className={selected === question.answer ? styles.expCorrect : styles.expWrong}>
            <div className={styles.expTitle}>
              {selected === question.answer ? '✅ Correct!' : `❌ Incorrect — Answer: ${question.answer}`}
            </div>
            <p className={styles.expText}>{question.explanation}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className={styles.nav}>
        {!revealed && (
          <button className={styles.skipBtn} onClick={handleSkip}>
            Skip
          </button>
        )}
        {revealed && (
          <button className={styles.nextBtn} onClick={handleNext}>
            {isLast ? 'See Results →' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  );
}

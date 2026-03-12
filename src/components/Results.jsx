import styles from './Results.module.css';

export default function Results({ answers, session, onRetry }) {
  const correct = answers.filter(a => a.isCorrect).length;
  const wrong = answers.filter(a => !a.isCorrect && !a.skipped).length;
  const skipped = answers.filter(a => a.skipped).length;
  const pct = Math.round((correct / answers.length) * 100);

  let emoji = '📚';
  let msg = 'Keep practicing!';
  if (pct >= 80) { emoji = '🎉'; msg = 'Excellent work!'; }
  else if (pct >= 60) { emoji = '💪'; msg = 'Good effort!'; }
  else if (pct >= 40) { emoji = '📖'; msg = 'Keep going!'; }

  return (
    <div className={styles.wrap}>
      {/* Score card */}
      <div className={styles.scoreCard}>
        <div className={styles.emoji}>{emoji}</div>
        <div className={styles.scoreNum}>{correct}<span>/{answers.length}</span></div>
        <div className={styles.scoreMsg}>{msg}</div>
        <div className={styles.scorePct}>{pct}% correct</div>

        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <div className={styles.statNum + ' ' + styles.cGreen}>{correct}</div>
            <div className={styles.statLabel}>Correct</div>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <div className={styles.statNum + ' ' + styles.cRed}>{wrong}</div>
            <div className={styles.statLabel}>Wrong</div>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <div className={styles.statNum + ' ' + styles.cGray}>{skipped}</div>
            <div className={styles.statLabel}>Skipped</div>
          </div>
        </div>
      </div>

      {/* Review */}
      <div className={styles.reviewTitle}>Answer Review</div>

      <div className={styles.reviewList}>
        {answers.map((ans, i) => (
          <div
            key={i}
            className={
              ans.isCorrect ? styles.revItemCorrect :
              ans.skipped ? styles.revItemSkipped :
              styles.revItemWrong
            }
          >
            <div className={styles.revHeader}>
              <span className={styles.revQ}>Q{i + 1}</span>
              <span className={
                ans.isCorrect ? styles.badgeCorrect :
                ans.skipped ? styles.badgeSkipped :
                styles.badgeWrong
              }>
                {ans.isCorrect ? '✓ Correct' : ans.skipped ? 'Skipped' : '✗ Wrong'}
              </span>
            </div>
            <p className={styles.revQText}>{ans.q}</p>

            <div className={styles.revOpts}>
              {ans.options.map(opt => {
                let cls = styles.revOptNeutral;
                if (opt === ans.correct) cls = styles.revOptCorrect;
                else if (opt === ans.chosen) cls = styles.revOptWrong;
                return (
                  <div key={opt} className={cls}>
                    {opt === ans.correct && '✓ '}
                    {opt === ans.chosen && opt !== ans.correct && '✗ '}
                    {opt}
                  </div>
                );
              })}
            </div>

            {!ans.isCorrect && (
              <div className={styles.revExp}>
                <span className={styles.revExpLabel}>Explanation: </span>
                {ans.explanation}
              </div>
            )}
          </div>
        ))}
      </div>

      <button className={styles.retryBtn} onClick={onRetry}>
        Retry Quiz
      </button>
    </div>
  );
}

import styles from './Welcome.module.css';

export default function Welcome({ session, onStart }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.avatar}>G</div>

        <h1 className={styles.greeting}>
          Hi Garima! 👋
        </h1>
        <p className={styles.sub}>
          I'm your personal CEE coach. Ready to help you crack the exam, one topic at a time.
        </p>

        <div className={styles.divider} />

        <div className={styles.todayBadge}>Today · {today}</div>

        <div className={styles.topicCard}>
          <div className={styles.topicIcon}>🧬</div>
          <div>
            <div className={styles.topicLabel}>Today's Topic</div>
            <div className={styles.topicName}>{session.topic}</div>
          </div>
        </div>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>{session.questions.length}</span>
            <span className={styles.metaLabel}>Questions</span>
          </div>
          <div className={styles.metaDot} />
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>MCQ</span>
            <span className={styles.metaLabel}>Format</span>
          </div>
          <div className={styles.metaDot} />
          <div className={styles.metaItem}>
            <span className={styles.metaNum}>Past</span>
            <span className={styles.metaLabel}>Papers</span>
          </div>
        </div>

        <button className={styles.startBtn} onClick={onStart}>
          Start Today's Quiz →
        </button>

        <p className={styles.tip}>
          💡 Tip: Answers are shown instantly after each selection.
        </p>
      </div>
    </div>
  );
}

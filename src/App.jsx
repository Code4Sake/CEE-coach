import { useState } from 'react';
import { getTodaySession } from './data/questions';
import Welcome from './components/Welcome';
import Quiz from './components/Quiz';
import Results from './components/Results';

const session = getTodaySession();

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [answers, setAnswers] = useState([]);

  return (
    <>
      {screen === 'welcome' && (
        <Welcome session={session} onStart={() => setScreen('quiz')} />
      )}
      {screen === 'quiz' && (
        <Quiz session={session} onFinish={(ans) => { setAnswers(ans); setScreen('results'); }} />
      )}
      {screen === 'results' && (
        <Results answers={answers} session={session} onRetry={() => { setAnswers([]); setScreen('welcome'); }} />
      )}
    </>
  );
}

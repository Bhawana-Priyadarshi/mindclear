import { useState, useRef } from 'react';

function App() {
  const [dump, setDump] = useState('');
  const [result, setResult] = useState(null);
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef(null);

  const handleSubmit = async () => {
    const res = await fetch('https://mindclear.onrender.com/organize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brainDump: dump })
    });
    const data = await res.json();
    setResult(data);
  };

  const toggleSound = () => {
    if (!soundOn) {
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
    setSoundOn(!soundOn);
  };

  return (
    <div style={styles.page}>
      <audio ref={audioRef} src="/breeze.mp3" />

      <div style={styles.header}>
        <h1 style={styles.title}>MindClear 🌿</h1>
        <button onClick={toggleSound} style={styles.soundButton}>
          {soundOn ? '🔈 Sound On' : '🔇 Sound Off'}
        </button>
      </div>

      <p style={styles.subtitle}>Dump everything on your mind. We'll sort it out.</p>

      <textarea
        rows={8}
        style={styles.textarea}
        value={dump}
        onChange={(e) => setDump(e.target.value)}
        placeholder="submit assignment, call mom, buy groceries, finish project, book dentist..."
      />
      <p style={styles.hint}>
        💡 Tip: words like "today", "urgent", "submit", "assignment", or a day of the week (e.g. "Monday") help us sort your tasks more accurately.
      </p>
      <button onClick={handleSubmit} style={styles.mainButton}></button>
      <br />
      <button onClick={handleSubmit} style={styles.mainButton}>
        Organize My Thoughts
      </button>

      {result && (
        <div style={styles.results}>
          <h3 style={styles.sectionTitle}>🔥 Today</h3>
          <ul>{result.today?.map((t, i) => <li key={i} style={styles.item}>{t}</li>)}</ul>
          <h3 style={styles.sectionTitle}>📅 This Week</h3>
          <ul>{result.thisWeek?.map((t, i) => <li key={i} style={styles.item}>{t}</li>)}</ul>
          <h3 style={styles.sectionTitle}>🗓️ Later</h3>
          <ul>{result.later?.map((t, i) => <li key={i} style={styles.item}>{t}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 600,
    margin: '0 auto',
    padding: '90px 40px',
    fontFamily: 'sans-serif',
    minHeight: '100vh',
    backgroundColor: '#eaf4ea',
  },
  
   header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  
  title: {
    color: '#2f4f3f',
    margin: 0,
  },
  subtitle: {
    color: '#4a6b57',
    marginTop: 0,
    marginBottom: 24,
    fontFamily: "'Caveat', cursive",
    fontWeight: 500,
    fontSize: 22,
  },
  hint: {
    fontSize: 13,
    color: '#6a8a76',
    fontStyle: 'italic',
    marginTop: -8,
    marginBottom: 16,
  },
  soundButton: {
    background: '#c8e6c9',
    border: 'none',
    borderRadius: 20,
    padding: '8px 16px',
    cursor: 'pointer',
    color: '#0c3320',
  },
  textarea: {
    width: '100%',
    fontSize: 16,
    padding: 12,
    borderRadius: 10,
    border: '1px solid #a8c9a8',
    backgroundColor: '#f4faf4',
    boxSizing: 'border-box',
     marginTop: 60,
     color: '#2f4f3f',
    colorScheme: 'light',
  },
  mainButton: {
    marginTop: 12,
    padding: '10px 24px',
    backgroundColor: '#6fa87a',
    color: 'white',
    border: 'none',
    borderRadius: 20,
    cursor: 'pointer',
    fontSize: 15,
  },
  results: {
    marginTop: 30,
  },
  sectionTitle: {
    color: '#3d5c47',
  },
  item: {
    color: '#3d5c47',
  },
};

export default App;
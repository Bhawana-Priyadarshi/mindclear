import { useState } from 'react';

function App() {
  const [dump, setDump] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    const res = await fetch('http://localhost:3001/organize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brainDump: dump })
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>MindClear 🧠</h1>
      <p>Dump everything on your mind. We'll sort it out.</p>
      <textarea
        rows={8}
        style={{ width: '100%', fontSize: 16, padding: 10 }}
        value={dump}
        onChange={(e) => setDump(e.target.value)}
        placeholder="submit assignment, call mom, buy groceries, finish project, book dentist..."
      />
      <br />
      <button onClick={handleSubmit} style={{ marginTop: 10, padding: '10px 20px' }}>
        Organize My Thoughts
      </button>

      {result && (
        <div style={{ marginTop: 30 }}>
          <h3>🔥 Today</h3>
          <ul>{result.today?.map((t, i) => <li key={i}>{t}</li>)}</ul>
          <h3>📅 This Week</h3>
          <ul>{result.thisWeek?.map((t, i) => <li key={i}>{t}</li>)}</ul>
          <h3>🗓️ Later</h3>
          <ul>{result.later?.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

export default App;
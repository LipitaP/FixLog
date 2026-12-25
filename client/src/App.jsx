import { useState } from 'react';
import { api } from './api.js';

export default function App() {
  const [errorText, setErrorText] = useState('');
  const [result, setResult] = useState(null);
  const [cause, setCause] = useState('');
  const [fix, setFix] = useState('');
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState(null);
  const [message, setMessage] = useState('');

  async function run(action) {
    setMessage('');
    try {
      await action();
    } catch (err) {
      setMessage(err.message);
    }
  }

  const check = () => run(async () => setResult(await api('/match', { errorText })));
  const save = () => run(async () => {
    const entry = await api('', { errorText, cause, fix });
    setResult({ found: true, entry });
    setCause('');
    setFix('');
  });
  const search = () => run(async () => setEntries(await api(`?q=${encodeURIComponent(query)}`)));

  return (
    <main>
      <h1>FixLog</h1>
      {message && <p role="alert">{message}</p>}

      <textarea rows="6" placeholder="Paste your error here" value={errorText}
        onChange={(e) => { setErrorText(e.target.value); setResult(null); }} />
      <button onClick={check} disabled={!errorText.trim()}>Check error</button>

      {result?.found && (
        <section>
          <h2>Solved before</h2>
          <p><b>Cause:</b> {result.entry.cause}</p>
          <p><b>Fix:</b> {result.entry.fix}</p>
          {result.entry.seenCount > 0 && (
            <p><b>Seen again:</b> {result.entry.seenCount} time(s)</p>
          )}
        </section>
      )}

      {result && !result.found && (
        <section>
          <h2>New error</h2>
          <input placeholder="Cause" value={cause} onChange={(e) => setCause(e.target.value)} />
          <textarea rows="3" placeholder="Fix" value={fix} onChange={(e) => setFix(e.target.value)} />
          <button onClick={save} disabled={!cause.trim() || !fix.trim()}>Save fix</button>
        </section>
      )}

      <h2>Search</h2>
      <input placeholder="Search saved errors" value={query} onChange={(e) => setQuery(e.target.value)} />
      <button onClick={search}>Search</button>
      {entries?.length === 0 && <p>No results</p>}
      {entries?.map((entry) => (
        <section key={entry._id}>
          <pre>{entry.errorText}</pre>
          <p><b>Fix:</b> {entry.fix}</p>
        </section>
      ))}
    </main>
  );
}
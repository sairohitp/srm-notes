import { useEffect, useMemo, useState } from 'react';
import './App.css';

const KEY = 'srm-notes';

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function matches(note, query) {
  const q = query.trim().toLowerCase();
  return !q || `${note.subject} ${note.title} ${note.body}`.toLowerCase().includes(q);
}

export default function App() {
  const [notes, setNotes] = useState(load);
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('All');
  const [draft, setDraft] = useState({ subject: '', title: '', body: '' });

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(notes)), [notes]);

  const subjects = useMemo(() => ['All', ...new Set(notes.map((n) => n.subject))].sort((a, b) => (a === 'All' ? -1 : a.localeCompare(b))), [notes]);
  const shown = notes.filter((n) => (subject === 'All' || n.subject === subject) && matches(n, query));

  function add(e) {
    e.preventDefault();
    const note = { subject: draft.subject.trim(), title: draft.title.trim(), body: draft.body.trim() };
    if (!note.subject || !note.title) return;
    setNotes([{ ...note, id: Date.now().toString(36), date: new Date().toISOString().slice(0, 10) }, ...notes]);
    setDraft({ subject: note.subject, title: '', body: '' });
  }

  return (
    <main className="app">
      <header>
        <h1>SRM Notes</h1>
        <p className="sub">Write notes for each course and find them again in seconds. Notes stay in this browser.</p>
      </header>

      <form className="card editor" onSubmit={add}>
        <label>Subject <input required maxLength={40} value={draft.subject} placeholder="18CSC205J Operating Systems" onChange={(e) => setDraft({ ...draft, subject: e.target.value })} /></label>
        <label>Title <input required maxLength={80} value={draft.title} placeholder="Process scheduling" onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
        <label className="wide">Note <textarea rows={4} value={draft.body} placeholder="FCFS, SJF, round robin..." onChange={(e) => setDraft({ ...draft, body: e.target.value })} /></label>
        <button type="submit" className="primary">Save note</button>
      </form>

      <div className="tools">
        <input type="search" aria-label="Search notes" placeholder="Search notes" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Filter by subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
          {subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {notes.length === 0 && <p className="empty">No notes yet. Save your first note above.</p>}
      {notes.length > 0 && shown.length === 0 && <p className="empty">No notes match this search.</p>}
      <ul className="notes">
        {shown.map((n) => (
          <li key={n.id} className="card note">
            <div className="meta"><span>{n.subject}</span><span>{n.date}</span></div>
            <h2>{n.title}</h2>
            {n.body && <p>{n.body}</p>}
            <button type="button" className="quiet" onClick={() => setNotes(notes.filter((x) => x.id !== n.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}

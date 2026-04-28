import { useEffect, useState, useContext } from "react";
import { getNotes, createNote, deleteNote } from "../api/notes-api";
import { AuthContext } from "../contexts/AuthContext";
import { LocaleContext } from "../contexts/LocaleContext";
import { ThemeContext } from "../contexts/ThemeContext";
import Navbar from "../components/Navbar";
import NoteItem from "../components/NoteItem";
import { FiPlus } from "react-icons/fi";

export default function HomePage() {
  const { token, logout } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const { toggleTheme } = useContext(ThemeContext);
  const { t, toggleLocale } = useContext(LocaleContext);

  async function fetchNotes() {
    const data = await getNotes(token);
    setNotes(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  async function handleAdd() {
    await createNote({ title, body }, token);
    setTitle("");
    setBody("");
    fetchNotes();
  }

  async function handleDelete(id) {
    await deleteNote(id, token);
    fetchNotes();
  }

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <div className="header">
        <h2>Aplikasi Catatan</h2>
        {/* <h2>{t.title}</h2> */}
        <Navbar />
      </div>

      <div className="input-item">
        <input placeholder="Judul" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Isi" value={body} onChange={(e) => setBody(e.target.value)} />
        <button onClick={handleAdd} className="tambah">
          <FiPlus />
        </button>
      </div>

      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onDelete={handleDelete} />
      ))}
    </>
  );
}

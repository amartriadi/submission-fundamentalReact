import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function DetailPage() {
  const { id } = useParams();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://notes-api.dicoding.dev/v1/notes/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Gagal mengambil data");
        }
        return res.json();
      })
      .then((result) => {
        setNote(result.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (!note) return <p>Data tidak ditemukan</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{note.title}</h1>
      <p>{note.body}</p>
      <small>ID: {note.id}</small>
    </div>
  );
}

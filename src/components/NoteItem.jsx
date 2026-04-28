import { BiTrash } from "react-icons/bi";
import { Link } from "react-router-dom";
export default function NoteItem({ note, onDelete }) {
  return (
    <>
      <div style={{ border: "1px solid", margin: "10px", padding: "10px" }}>
        <Link to={`/notes/${note.id}`}>
          <h4>{note.title}</h4>
        </Link>

        <button onClick={() => onDelete(note.id)}>
          <BiTrash />
        </button>
      </div>
    </>
  );
}

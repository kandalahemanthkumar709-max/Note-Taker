import "../styles/NotesList.css";
import { useNavigate } from "react-router-dom";
import { removeNote } from "../slices/noteSlice";
import { useSelector,useDispatch } from "react-redux";
import { fetchNotes } from "../slices/noteSlice";
import { useEffect } from "react";

export default function NotesList() {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const notes = useSelector((state) => {
    return state.note.data;
  })

  useEffect(() =>{
      dispatch(fetchNotes());
  }, [])

  const cardDetails = (_id) => {
    // navigate(`/notes/${_id}`);
    console.log("Clicked note ID:", _id); // Debug log
    navigate(`/note-details/${_id}`);
  }
  return (
    <div className="notes-page">

      <div className="header">
        <h1>My Notes</h1>
      </div>

      {notes.length === 0 ? (

        <div className="empty-banner">
          <h2>No Notes Found</h2>
          <p>You haven’t created any notes yet.</p>
          <p>Start by adding your first note.</p>

          <button
            className="add-btn"
            onClick={() => navigate("/add-note")}
          >
            Add Note
          </button>
        </div>

      ) : (

        <div className="notes-grid">

          {notes.map((note) => (

            <div
              key={note._id}
              className="note-card"
              onClick={() => cardDetails(note._id)}
            >

              <h3>{note.title}</h3>
              <p>{note.body}</p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}
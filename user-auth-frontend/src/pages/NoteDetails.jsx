import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { removeNote } from "../slices/noteSlice";
import NotesForm from "../components/NotesForm";
import "../styles/NoteDetails.css";

export default function NoteDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const notes = useSelector((state) => state.note.data);

  const note = notes.find((n) => n._id === id);

  if (!note) {
    return <p>pending...</p>;
  }


  return (
    <div className="note-details-container">
      <div className="note-top-bar">
        <Link to="/notes-list" className="back-link">← Back to Notes</Link>
        
        <div className="note-actions-top">
          <button onClick={() => setIsEditing(true)} className="top-action-btn edit-action" title="Edit Note">
            <span className="action-icon">✏️</span> Edit
          </button>
          <button onClick={() => {
            if(window.confirm("Are you sure you want to delete this note?")) {
              dispatch(removeNote(id));
              navigate("/notes-list");
            }
          }} className="top-action-btn delete-action" title="Delete Note">
            <span className="action-icon">🗑️</span> Delete
          </button>
        </div>
      </div>

      <div className="note-content-area">
        <h1 className="note-title">{note.title}</h1>
        <p className="note-body">{note.body}</p>
      </div>

      {isEditing && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setIsEditing(false)}>×</button>
            <NotesForm 
              initialData={note} 
              noteId={note._id}
              onCancel={() => setIsEditing(false)}
              isEdit={true} 
            />
          </div>
        </div>
      )}
    </div>
  );
}

import { useState} from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux"; 
import { addNote, updateNote } from "../slices/noteSlice";
import "../styles/NotesForm.css";

export default function NotesForm({ initialData, onCancel, isEdit }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    body: initialData?.body || ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // remove error when user starts typing
    if (errors[name]) {
        setErrors({
        ...errors,
        [name]: ""
    });
  }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    } else if (formData.title.length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!formData.body.trim()) {
      newErrors.body = "Note cannot be empty";
    } else if (formData.body.length < 10) {
      newErrors.body = "Note must be at least 10 characters";
    }

    return newErrors;
  };
  const redirect = () => {
    // This function can be used to navigate to another page after adding a note
    // For example, you can use useNavigate from react-router-dom to redirect to the notes list page
    console.log("redirecting to notes list...");
    navigate('/notes-list');
  }
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      if (isEdit) {
        dispatch(updateNote({ 
          _id: initialData._id, 
          formData, 
          redirect: () => {
            if (onCancel) onCancel();
          } 
        }));
      } else {
        console.log("Form Submitted:", formData);
        dispatch(addNote({ formData, redirect }));

        setFormData({
          title: "",
          body: ""
        });
      }
    }
  };

  return (
    <div className="note-container">
      <form className="note-form" onSubmit={handleSubmit}>
        <h2>{isEdit ? "Edit Note" : "Create Note"}</h2>


        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
          {errors.title && <span className="error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label>Note</label>
          <textarea
            name="body"
            rows="4"
            value={formData.body}
            onChange={handleChange}
          />
          {errors.body && <span className="error">{errors.body}</span>}
        </div>

        <div className="form-actions">
          {isEdit && onCancel && (
            <button type="button" className="btn btn-cancel" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {isEdit ? "Update" : "Add Note"}
          </button>
        </div>
      </form>
    </div>
  );
}
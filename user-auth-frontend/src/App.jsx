import { useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch} from "react-redux";

import Welcome from "./pages/Welcome";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";
import  Account from "./pages/Account";
import PrivateRoute from "./components/PrivateRoute";
import NotesForm from "./components/NotesForm";
import NotesList from "./pages/NotesList";
import NoteDetails from "./pages/NoteDetails";
import { logOut, fetchUserDetails } from "./slices/authSlice";
import { fetchNotes } from "./slices/noteSlice";

import "./App.css"; 

function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {isAuthenticated, user} = useSelector((state) => state.auth); 
  // console.log("User in App.jsx:", user);

  useEffect(() => { 
    const token = localStorage.getItem('token');
    if (token) {
      // You can add logic here to validate the token and fetch user data if needed
      dispatch(fetchUserDetails());
      dispatch(fetchNotes());
    }
  }, []);
  // if(localStorage.getItem('token') && !isAuthenticated) {
  //   return <p>Loading...</p>
  // }

  return (    
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Welcome</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          {!isAuthenticated && (
            <>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
            </>
          )}
          {isAuthenticated && (
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          )}
          {isAuthenticated && 
           <li>
              <Link to="/account">My Account</Link>
            </li>
          }
          {isAuthenticated && 
            <li>
              <Link to="/add-note">Add Notes</Link>
            </li>
          }
          {isAuthenticated && 
            <li>
              <Link to="/notes-list">Notes</Link>
            </li>
          }
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          {isAuthenticated && (
            <li>
              <Link to="/login" onClick={() =>{
                localStorage.removeItem('token');
                dispatch(logOut());
                navigate("/login");
              }}>Logout</Link>
            </li>
          )}
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/contact" element={ <Contact />} />
        <Route path="/account" element={ <PrivateRoute><Account /></PrivateRoute> } />
        <Route path="/add-note" element={ <PrivateRoute><NotesForm /></PrivateRoute> } />
        <Route path="/notes-list" element={ <PrivateRoute><NotesList /></PrivateRoute> } />
        <Route path="/note-details/:id" element={ <PrivateRoute><NoteDetails /></PrivateRoute> } /> 
      </Routes>
    </div>
  );
}

export default App;

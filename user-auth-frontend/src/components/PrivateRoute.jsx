import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function PrivateRoute(props) {
    const navigate = useNavigate();

    useEffect(() => {
        // Private route logic here
        if(!localStorage.getItem('token')) { // without logging in, if the user tries to access a protected route, they will be redirected to the login page
            navigate('/login');
        }
    }, []);
    if(!localStorage.getItem('token')) { // loading is called  before the navigate function redirects the user to the login page, so we can show a loading message until the redirection happens
            return <p>Loging...</p>
    }

    return props.children; // if the user is authenticated, render the child component (the protected page)
}
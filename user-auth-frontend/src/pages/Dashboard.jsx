import { useSelector } from "react-redux";
export default function Dashboard() {
    const user = useSelector((state) => state.auth.user);
    return (
        <div style={{ padding: '20px' }}>
            <h1>Welcome {user?.username}!</h1>
            <p>This is a protected route. Only authenticated users can see this.</p>
        </div>
    );
}
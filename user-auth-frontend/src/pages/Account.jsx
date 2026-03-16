import { useSelector } from "react-redux";
import "../styles/Account.css";
function Account(){
    
    const {username, email, _id} = useSelector((state) => state.auth.user);

  return (
    <div className="account-container">
      <div className="account-card">
        <h2 className="account-title">My Account</h2>

        <div className="account-field">
          <label>Username</label>
          <input type="text" placeholder={username} disabled />
        </div>

        <div className="account-field">
          <label>Email</label>
          <input type="text" placeholder={email} disabled />
        </div>

        <div className="account-field">
          <label>User ID</label>
          <input type="text" placeholder={_id} disabled />
        </div>

        <button className="edit-btn">Edit Profile</button>
      </div>
    </div>
  );
};
export default Account;
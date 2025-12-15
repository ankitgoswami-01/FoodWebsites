import "../../styles/auth.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
      const navigate = useNavigate();
  return (
    <div className="login-wrapper">
      <div className="login-container">
        
        {/* LEFT IMAGE SECTION */}
        <div className="login-left">
          <div className="logo">
            Productr<span> 
          <img src="/Vector.png" alt="" /></span></div>

          <div className="image-card">
            <div className="image-card1">
              <p> Uplist your <br/> product to market </p>
             </div>
            
          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <div className="login-right">
          <h2>Login to your Productr Account</h2>

          <label>Email or Phone number</label>
          <input type="text" placeholder="Enter email or phone number" />

          <button className="login-btn" onClick={() => navigate("/dashboard")}>Login</button>

          <div className="signup-box">
            <p>Don’t have a Productr Account </p>
            <a href="#">SignUp Here</a>
          </div>
        </div>

      </div>
    </div>
  );
}

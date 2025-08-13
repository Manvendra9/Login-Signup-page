import { useState } from "react";
import { Lock, Mail, User, Eye, EyeOff } from "lucide-react";
import "./styles.css";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(isSignUp ? "Signing up" : "Logging in", { email, password, username });
  };

  return (
    <div className="container">
      <div className="glowing-box">
        <h2 className="title">{isSignUp ? "Create Account" : "Aap ka sawgat hai"}</h2>
        <form onSubmit={handleSubmit} className="form">
          {isSignUp && (
            <div className="input-group">
              <User className="icon" size={22} />
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-field"
              />
            </div>
          )}

          <div className="input-group">
            <Mail className="icon" size={22} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
          </div>

          <div className="input-group">
            <Lock className="icon" size={22} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
            />
            <button
              type="button"
              className="eye-button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
            </button>
          </div>

          <button type="submit" className="login-button">
            {isSignUp ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="signup-text">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}
          <button className="toggle-button" onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

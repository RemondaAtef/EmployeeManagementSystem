import { GoogleLogin } from "@react-oauth/google";

function Login({ onLoginSuccess }) {
  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Employee Management</h1>
        <p className="login-subtitle">Sign in with your Google account to continue.</p>

        <GoogleLogin
          onSuccess={(credentialResponse) => {           
            onLoginSuccess(credentialResponse.credential);
          }}
          onError={() => {
            console.error("Google sign-in failed");
          }}
        />
      </div>
    </div>
  );
}

export default Login;

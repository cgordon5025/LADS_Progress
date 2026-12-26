import { useState } from 'react'
import { GoogleLogin } from "@react-oauth/google";

import './App.css'
import Apollo from './features/apollo';
import RenderRoutes from './pages/routes';

function App() {
  const [user, setUser] = useState(null)
  const [error, setError] = useState(null)
  const [count, setCount] = useState(0)

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setError("");
      const response = await fetch('http://localhost:5001/auth/google/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ credential: credentialResponse.credential })
        }
      )
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Google login failed");
      }
      setUser(data);
      console.log("Google login successful:", data);
      console.log("json token:", Boolean(data.token));
    } catch (err) {
      setError("Failed to authenticate with Google")
      console.log(err);
    }
  }
  // return (
  //   <main style={{
  //     maxWidth: "500px",
  //     margin: "100px auto",
  //     textAlign: "center",
  //     fontFamily: "Arial"
  //   }}>
  //     <h1>LaDS Planner</h1>
  //     <p>Backend authentication test</p>

  //     {!user ? (
  //       <GoogleLogin
  //         onSuccess={handleGoogleSuccess}
  //         onError={() => setError("Google login failed")}
  //       />
  //     ) : (
  //       <div>
  //         <h2>Welcome, {user.username}!</h2>
  //         <p>{user.email}</p>
  //         <p>Database account created or retrieved successfully.</p>

  //         <button onClick={() => setUser(null)}>
  //           Sign out (test UI only)
  //         </button>
  //       </div>
  //     )}

  //     {error && (
  //       <p style={{ color: "red" }}>{error}</p>
  //     )}
  //   </main>
  // );
  return (
    <>
      <Apollo>
        <div classname="App">
          <RenderRoutes />
        </div>
      </Apollo></>
  )
}

export default App

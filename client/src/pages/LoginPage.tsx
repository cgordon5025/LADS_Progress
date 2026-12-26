import { GoogleLogin } from "@react-oauth/google";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
type User = {
    username: String
    email: String
}
function LoginPage() {
    const [user, setUser] = useState<User | null>(null)
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()
    const handleGoogleSuccess = async (credentialResponse: any) => {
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
            setUser(data.user);
            navigate("/dashboard")
            console.log("Google login successful:", data);
            console.log("json token:", Boolean(data.token));
        } catch (err) {
            setError("Failed to authenticate with Google")
            console.log(err);
        }
    }
    // const
    useEffect(() => {
        console.log("user: ", user)
    }, [user])
    return (
        <main style={{
            maxWidth: "500px",
            margin: "100px auto",
            textAlign: "center",
            fontFamily: "Arial"
        }}>
            <h1>LaDS Planner</h1>
            <p>Backend authentication test</p>

            {!user ? (
                <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() => setError("Google login failed")}
                />
            ) : (
                <div>
                    <h2>Welcome, {user.username}!</h2>
                    <p>{user.email}</p>
                    <p>Database account created or retrieved successfully.</p>

                    <button onClick={() => setUser(null)}>
                        Sign out (test UI only)
                    </button>
                </div>
            )}

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}
        </main>
    );
}

export default LoginPage
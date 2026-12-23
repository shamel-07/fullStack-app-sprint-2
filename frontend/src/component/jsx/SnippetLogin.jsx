import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../css/SnippetLogin.css"

function SnippetLogin() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const login = async (email, password) => {
        try {
            const res = await axios.post("http://localhost:3000/api/auth/login", {email, password})
            localStorage.setItem("token", res.data.token)
            navigate("/h")
        } catch (error) {
            if (error.response) {
                setError(error.response.data.message)
            } else {
                setError("server not reachable: " + error.message)
            }
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError("")
        login(email, password)
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <h1 className="login-title">Snippet Vault</h1>
                <p className="login-subtitle">Sign in to access your snippets</p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <label>
                        Email
                        <input
                            type="email"
                            placeholder="your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Password
                        <input
                            type="password"
                            placeholder="your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </label>

                    {error && <p className="login-error">{error}</p>}

                    <button type="submit" className="login-btn">Login</button>
                </form>
            </div>
        </div>
    )
}

export default SnippetLogin

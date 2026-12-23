import { Navigate } from "react-router-dom"

function ProtectedRoute({ children }) {
    return localStorage.getItem("token") ? children : <Navigate to="/" />
}

export default ProtectedRoute
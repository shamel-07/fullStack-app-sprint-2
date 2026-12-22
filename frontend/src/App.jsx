import { Routes, Route } from "react-router-dom"
import SnippetVault from "./component/jsx/SnippetVault"
import SnippetLogin from "./component/jsx/SnippetLogin"
import ProtectedRoute from "./component/jsx/ProtectedRoute"

function App() {
  return (
      <Routes>
        <Route path="/login" element={<SnippetLogin />} />
        <Route path="/" element={
            <ProtectedRoute>
              <SnippetVault />
            </ProtectedRoute>
          }
        />
      </Routes>
  );
}

export default App

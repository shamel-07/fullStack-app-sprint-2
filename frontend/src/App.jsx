import { Routes, Route } from "react-router-dom"
import SnippetVault from "./component/jsx/SnippetVault"

function App() {
  return (
      <Routes>
        <Route path="/" element={<SnippetVault />} />
      </Routes>
  );
}

export default App
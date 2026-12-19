import { useState } from "react";
import "../css/SnippetCard.css";

function SnippetCard({ snippet, onEdit, onDelete, onTogglePin }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.log(error, "error copying code");
    }
  };

  return (
    <div className="card">
      <div className="card-top">
        <div>
          <h3>{snippet.title}</h3>
          <div className="badges">
            <span className="badge">{snippet.language}</span>
            {snippet.collection && (
              <span
                className="badge collection-badge"
                style={{ borderColor: snippet.collection.color }}
              >
                {snippet.collection.name}
              </span>
            )}
          </div>
        </div>
        <button
          className={snippet.isPinned ? "pin active" : "pin"}
          onClick={() => onTogglePin(snippet)}
        >
          {snippet.isPinned ? "Pinned" : "Pin"}
        </button>
      </div>

      <pre className="code-box">
        <code>{snippet.code}</code>
      </pre>

      <div className="tags">
        {(snippet.tags || []).map((tag, i) => (
          <span key={i} className="tag">
            #{tag}
          </span>
        ))}
      </div>

      <div className="actions">
        <button onClick={handleCopy}>{copied ? "Copied!" : "Copy"}</button>
        <button onClick={() => onEdit(snippet)}>Edit</button>
        <button className="danger" onClick={() => onDelete(snippet.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default SnippetCard
import "../css/SnippetCard.css"

function SnippetCard({ snippet, onEdit, onDelete, onTogglePin }) {
    const handleCopy = () => {
        navigator.clipboard.writeText(snippet.code)
    };

    return (
        <div className="card">
            <div className="card-top">
                <div>
                    <h3>{snippet.title}</h3>
                    <span className="badge">{snippet.language}</span>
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
                    <span key={i} className="tag">#{tag}</span>
                ))}
            </div>

            <div className="actions">
                <button onClick={handleCopy}>Copy</button>
                <button onClick={() => onEdit(snippet)}>Edit</button>
                <button className="danger" onClick={() => onDelete(snippet.id)}>Delete</button>
            </div>
        </div>
    );
}

export default SnippetCard
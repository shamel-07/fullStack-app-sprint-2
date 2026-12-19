import { useEffect, useState } from "react";
import "../css/SnippetModel.css";

const emptyForm = {
    title: "",
    language: "JavaScript",
    collectionId: "",
    code: "",
    tagsText: "",
};

function SnippetModal({ isOpen, initialData, collections = [], onClose, onSave }) {
    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        if (initialData) {
            setForm({
                title: initialData.title || "",
                language: initialData.language || "JavaScript",
                collectionId: initialData.collectionId ? String(initialData.collectionId) : "",
                code: initialData.code || "",
                tagsText: (initialData.tags || []).join(", "),
            });
        } else {
            setForm(emptyForm);
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const tags = form.tagsText
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

        onSave({
            title: form.title,
            language: form.language,
            collectionId: form.collectionId ? Number(form.collectionId) : null,
            code: form.code,
            tags,
        });
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h2>{initialData ? "Edit Snippet" : "New Snippet"}</h2>

                <form onSubmit={handleSubmit} className="modal-form">
                    <input
                        type="text"
                        placeholder="Title"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        required
                    />

                    <select
                        value={form.language}
                        onChange={(e) => setForm({ ...form, language: e.target.value })}
                    >
                        <option value="JavaScript">JavaScript</option>
                        <option value="CSS">CSS</option>
                        <option value="MySQL">MySQL</option>
                        <option value="Prompt">Prompt</option>
                    </select>

                    <select
                        value={form.collectionId}
                        onChange={(e) => setForm({ ...form, collectionId: e.target.value })}
                    >
                        <option value="">No Collection</option>
                        {collections.map((col) => (
                            <option key={col.id} value={col.id}>
                                {col.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="text"
                        placeholder="Tags (e.g. react, hooks, api)"
                        value={form.tagsText}
                        onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                    />

                    <textarea
                        rows="6"
                        spellCheck={false}
                        placeholder="Paste code or prompt here..."
                        value={form.code}
                        onChange={(e) => setForm({ ...form, code: e.target.value })}
                        required
                    />

                    <div className="modal-actions">
                        <button type="button" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="primary">
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default SnippetModal;
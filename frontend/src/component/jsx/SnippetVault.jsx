import { useEffect, useState } from "react"
import axios from "axios"
import SnippetCard from "./SnippetCard"
import SnippetModal from "./SnippetModal"
import "../css/SnippetVault.css"

const API_URL = "http://localhost:3000/api/snippets";
const LANGUAGES = ["All", "JavaScript", "CSS", "MySQL", "Prompt"]

function SnippetVault() {
    const [snippets, setSnippets] = useState([])
    const [language, setLanguage] = useState("All")
    const [search, setSearch] = useState("");
    const [isLoading, setIsLoading] = useState(false)
    const [modalOpen, setModalOpen] = useState(false)
    const [editingSnippet, setEditingSnippet] = useState(null)

    const fetchData = async () => {
        try {
            setIsLoading(true)
            const params = {}
            if (language !== "All") params.language = language
            if (search.trim()) params.search = search.trim()

            const response = await axios.get(API_URL, { params })
            setSnippets(response.data)
        } catch (error) {
            console.log(error, "error from fetching data")
        } finally {
            setIsLoading(false)
        }
    };

    useEffect(() => {
        fetchData();
    }, [language, search])

    const handleSave = async (load) => {
        try {
            if (editingSnippet) {
                await axios.put(`${API_URL}/${editingSnippet.id}`, load)
            } else {
                await axios.post(API_URL, load)
            }
            setModalOpen(false)
            setEditingSnippet(null)
            fetchData()
        } catch (error) {
            console.log(error, "error from saving snippet")
        }
    }

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`)
            fetchData()
        } catch (error) {
            console.log(error, "error from deleting snippet")
        }
    };

    const handleTogglePin = async (snippet) => {
        try {
            await axios.put(`${API_URL}/${snippet.id}`, {
                isPinned: !snippet.isPinned,
            });
            fetchData();
        } catch (error) {
            console.log(error, "error from toggling pin")
        }
    };

    return (
        <div className="page">
            <header className="topbar">
                <h1>Snippet Vault</h1>
                <div className="controls">
                    <input
                        type="text"
                        placeholder="Search title..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button
                        className="add-btn"
                        onClick={() => {
                            setEditingSnippet(null)
                            setModalOpen(true)
                        }}
                    >
                        + Add Snippet
                    </button>
                </div>
            </header>

            <div className="filters">
                {LANGUAGES.map((lang) => (
                    <button
                        key={lang}
                        className={language === lang ? "active" : ""}
                        onClick={() => setLanguage(lang)}
                    >
                        {lang}
                    </button>
                ))}
            </div>

            {isLoading ? (
                <div>Loading...</div>
            ) : snippets.length === 0 ? (
                <div>No snippets found.</div>
            ) : (
                <main className="grid">
                    {snippets.map((snippet) => (
                        <SnippetCard
                            key={snippet.id}
                            snippet={snippet}
                            onEdit={(item) => {
                                setEditingSnippet(item)
                                setModalOpen(true)
                            }}
                            onDelete={handleDelete}
                            onTogglePin={handleTogglePin}
                        />
                    ))}
                </main>
            )}

            <SnippetModal
                isOpen={modalOpen}
                initialData={editingSnippet}
                onClose={() => {
                    setModalOpen(false)
                    setEditingSnippet(null)
                }}
                onSave={handleSave}
            />
        </div>
    );
}

export default SnippetVault
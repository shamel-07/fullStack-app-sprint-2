import { useEffect, useState } from "react";
import SnippetCard from "./SnippetCard";
import SnippetModal from "./SnippetModal";
import "../css/SnippetVault.css";
import api from "../../Api";
import { useNavigate } from "react-router-dom";

const API_URL = "/api/snippets";
const COLLECTIONS_URL = "/api/collections";
const LANGUAGES = ["All", "JavaScript", "CSS", "MySQL", "Prompt"];

function SnippetVault() {
    const [snippets, setSnippets] = useState([]);
    const [collections, setCollections] = useState([]);
    const [language, setLanguage] = useState("All");
    const [collectionId, setCollectionId] = useState("All");
    const [newCollectionName, setNewCollectionName] = useState("");
    const [search, setSearch] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingSnippet, setEditingSnippet] = useState(null);
    const navigate = useNavigate()

    const fetchCollections = async () => {
        try {
            const response = await api.get(COLLECTIONS_URL);
            setCollections(response.data);
        } catch (error) {
            console.log(error, "error from fetching collections");
        }
    };

    const fetchData = async () => {
        try {
            setIsLoading(true);
            const params = {};
            if (language !== "All") params.language = language;
            if (collectionId !== "All") params.collectionId = collectionId;
            if (search.trim()) params.search = search.trim();

            const response = await api.get(API_URL, { params });
            setSnippets(response.data);
        } catch (error) {
            console.log(error, "error from fetching data");
        } finally {
            setIsLoading(false);
        }
    };

    const getProfile = async () => {
        try {
            const res = await api.get("/api/auth/profile")
            return res.data
        } catch (error) {
            console.log("something went wrong:", error.message)
        }
    }

    useEffect(() => {
        fetchCollections();
    }, []);

    useEffect(() => {
        fetchData();
    }, [language, collectionId, search]);

    useEffect(() => {
        getProfile();
    }, []);

    const handleCreateCollection = async (e) => {
        e.preventDefault();
        if (!newCollectionName.trim()) return;
        try {
            await api.post(COLLECTIONS_URL, { name: newCollectionName.trim() });
            setNewCollectionName("");
            fetchCollections();
        } catch (error) {
            console.log(error, "error from creating collection");
        }
    };

    const handleSave = async (payload) => {
        try {
            if (editingSnippet) {
                await api.put(`${API_URL}/${editingSnippet.id}`, payload);
            } else {
                await api.post(API_URL, payload);
            }
            setModalOpen(false);
            setEditingSnippet(null);
            fetchData();
            fetchCollections();
        } catch (error) {
            console.log(error, "error from saving snippet");
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`${API_URL}/${id}`);
            fetchData();
            fetchCollections();
        } catch (error) {
            console.log(error, "error from deleting snippet");
        }
    };

    const handleTogglePin = async (snippet) => {
        try {
            await api.put(`${API_URL}/${snippet.id}`, {
                isPinned: !snippet.isPinned,
            });
            fetchData();
        } catch (error) {
            console.log(error, "error from toggling pin");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token")
        navigate("/")
    }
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
                            setEditingSnippet(null);
                            setModalOpen(true);
                        }}
                    >
                        + Add Snippet
                    </button>
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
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

            <div className="collections-bar">
                <select
                    value={collectionId}
                    onChange={(e) => setCollectionId(e.target.value)}
                >
                    <option value="All">All Collections</option>
                    {collections.map((col) => (
                        <option key={col.id} value={col.id}>
                            {col.name} ({col.snippets?.length ?? 0})
                        </option>
                    ))}
                </select>

                <form onSubmit={handleCreateCollection} className="collection-form">
                    <input
                        type="text"
                        placeholder="New collection..."
                        value={newCollectionName}
                        onChange={(e) => setNewCollectionName(e.target.value)}
                    />
                    <button type="submit">+ Collection</button>
                </form>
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
                                setEditingSnippet(item);
                                setModalOpen(true);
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
                collections={collections}
                onClose={() => {
                    setModalOpen(false);
                    setEditingSnippet(null);
                }}
                onSave={handleSave}
            />
        </div>
    );
}

export default SnippetVault
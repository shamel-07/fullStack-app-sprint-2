import { Snippet, Collection } from "../models/index.js";

export const getAllSnippets = async (req, res) => {
    try {
        const { language, search, collectionId } = req.query;
        const where = {};

        if (language && language !== "All") {
            where.language = language;
        }
        if (collectionId && collectionId !== "All") {
            where.collectionId = collectionId;
        }

        let snippets = await Snippet.findAll({
            where,
            include: [{ model: Collection, as: "collection", attributes: ["id", "name", "color"] }],
            order: [
                ["isPinned", "DESC"],
                ["updatedAt", "DESC"],
            ],
        });

        if (search) {
            const q = search.toLowerCase();
            snippets = snippets.filter((s) => s.title.toLowerCase().includes(q));
        }

        res.status(200).json(snippets);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getSnippetById = async (req, res) => {
    try {
        const snippet = await Snippet.findByPk(req.params.id);
        if (!snippet) {
            return res.status(404).json({ error: "Snippet not found" });
        }
        res.status(200).json(snippet);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createSnippet = async (req, res) => {
    try {
        const snippet = await Snippet.create(req.body);
        res.status(201).json(snippet);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const updateSnippet = async (req, res) => {
    try {
        const [updated] = await Snippet.update(req.body, {
            where: { id: req.params.id },
        });

        if (!updated) {
            return res.status(404).json({ error: "Snippet not found" });
        }

        const snippet = await Snippet.findByPk(req.params.id);
        res.status(200).json(snippet);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const deleteSnippet = async (req, res) => {
    try {
        const deleted = await Snippet.destroy({
            where: { id: req.params.id },
        });

        if (!deleted) {
            return res.status(404).json({ error: "Snippet not found" });
        }

        res.status(200).json({ message: "Snippet deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
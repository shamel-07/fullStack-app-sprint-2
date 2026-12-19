import { Collection, Snippet } from "../models/index.js";

export const getAllCollections = async (req, res) => {
    try {
        const collections = await Collection.findAll({
            include: [{ model: Snippet, as: "snippets", attributes: ["id"] }],
            order: [["createdAt", "DESC"]],
        });
        res.status(200).json(collections);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createCollection = async (req, res) => {
    try {
        const collection = await Collection.create(req.body);
        res.status(201).json(collection);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const updateCollection = async (req, res) => {
    try {
        const [updated] = await Collection.update(req.body, {
            where: { id: req.params.id },
        });
        if (!updated) {
            return res.status(404).json({ error: "Collection not found" });
        }
        const collection = await Collection.findByPk(req.params.id);
        res.status(200).json(collection);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const deleteCollection = async (req, res) => {
    try {
        const deleted = await Collection.destroy({
            where: { id: req.params.id },
        });
        if (!deleted) {
            return res.status(404).json({ error: "Collection not found" });
        }
        res.status(200).json({ message: "Collection deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
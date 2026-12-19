import { Router } from "express";
import {
    getAllSnippets,
    getSnippetById,
    createSnippet,
    updateSnippet,
    deleteSnippet,
} from "../controllers/snippet.controller.js";

const router = Router();

router.get("/", getAllSnippets);
router.get("/:id", getSnippetById);
router.post("/", createSnippet);
router.put("/:id", updateSnippet);
router.delete("/:id", deleteSnippet);

export default router;
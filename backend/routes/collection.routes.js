import { Router } from "express";
import {
    getAllCollections,
    createCollection,
    updateCollection,
    deleteCollection,
} from "../controllers/collection.controller.js";

const router = Router();

router.get("/", getAllCollections);
router.post("/", createCollection);
router.put("/:id", updateCollection);
router.delete("/:id", deleteCollection);

export default router;
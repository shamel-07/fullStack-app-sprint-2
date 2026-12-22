import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import "./models/index.js"; // registers all the tables (including users) before sync
import auth from "./middleware/auth.js";
import authRoutes from "./routes/auth.routes.js";
import snippetRoutes from "./routes/snippet.routes.js";
import collectionRoutes from "./routes/collection.routes.js";

if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is missing in .env");
    process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/snippets", auth, snippetRoutes);
app.use("/api/collections", auth, collectionRoutes);

const PORT = process.env.PORT;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => console.log(`server is listening on port ${PORT}`));
};

startServer();

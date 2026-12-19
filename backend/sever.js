import express from "express";
import { connectDB } from "./config/db.js";
import snippetRoutes from "./routes/snippet.routes.js";
import cors from "cors";
import collectionRoutes from "./routes/collection.routes.js";


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/snippets", snippetRoutes)
app.use("/api/collections", collectionRoutes)

const PORT = process.env.PORT;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => console.log(`server is listening on port ${PORT}`));
};

startServer();
import jwt from "jsonwebtoken";

function auth(req, res, next) {
    const header = req.headers.authorization;
    const token = header && header.split(" ")[1];
    if (!token) return res.status(401).json({ message: "no token" });

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = payload.id;
        next();
    } catch (error) {
        res.status(401).json({ message: "invalid token" });
    }
}

export default auth
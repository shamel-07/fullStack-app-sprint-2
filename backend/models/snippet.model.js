import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Snippet = sequelize.define(
    "Snippet",
    {
        title: { type: DataTypes.STRING, allowNull: false },
        language: {
            type: DataTypes.STRING,
            defaultValue: "JavaScript",
        },
        code: { type: DataTypes.TEXT, allowNull: false },
        tags: { type: DataTypes.JSON, defaultValue: [] },
        isPinned: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    {
        tableName: "snippets",
        timestamps: true,
    }
);

export default Snippet;
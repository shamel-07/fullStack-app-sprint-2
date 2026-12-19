import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Collection = sequelize.define(
    "Collection",
    {
        name: { type: DataTypes.STRING, allowNull: false },
        description: { type: DataTypes.STRING, defaultValue: "" },
        color: { type: DataTypes.STRING, defaultValue: "#4f8cff" },
    },
    {
        tableName: "collections",
        timestamps: true,
    }
);

export default Collection
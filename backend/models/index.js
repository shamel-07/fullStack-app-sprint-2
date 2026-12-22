import sequelize from "../config/db.js";
import Snippet from "./snippet.model.js";
import Collection from "./collection.model.js";
import User from "./User.js";

Collection.hasMany(Snippet, { foreignKey: "collectionId", as: "snippets" });
Snippet.belongsTo(Collection, { foreignKey: "collectionId", as: "collection", onDelete: "SET NULL" });

export { sequelize, Snippet, Collection, User }
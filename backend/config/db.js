import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: "mysql",
        logging: false,
    }
);

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("MYSQL Connected");
        await sequelize.sync({ alter: true });
    } catch (err) {
        console.error("DB failed to connect", err.message);
        process.exit(1);
    }
};

export default sequelize;
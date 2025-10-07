import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "secret";
const PORT = process.env.PORT || 5000;
const MONGODB_URL = process.env.DATABASE_URL || "";

export { JWT_SECRET, PORT, MONGODB_URL };

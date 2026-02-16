import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT;
const TOKEN = process.env.TOKEN;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export {
    PORT,
    TOKEN,
    __dirname,
    __filename
}
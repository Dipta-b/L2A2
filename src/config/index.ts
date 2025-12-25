import dotenv from 'dotenv';
import path from 'path';


dotenv.config({ path: path.join(process.cwd(), ".env") });

const config = {
    port: Number(process.env.PORT),
    connectionString: String(process.env.CONNECTION_STRING),
    jwtSecret: String(process.env.JWT_SECRET)
}

export default config;
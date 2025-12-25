import { pool } from "../../config/db"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../../config";

const loginUser = async (email: string, password: string) => {
    const result = await pool.query(`
    
    SELECT * FROM Users WHERE email=$1`, [email]);

    if (result.rows.length === 0) {
        throw new Error("Invalid email or password");
    }

    const user = result.rows[0];


    const matchPassword = await bcrypt.compare(password, user.password);


    if (!matchPassword) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, phone: user.phone }, config.jwtSecret, { expiresIn: "7d" });
    console.log({ token })
    return { user, token };
}


const signupUser = async (name: string, email: string, password: string, phone: string, role: string) => {
    const existUser = await pool.query(`
        SELECT id FROM Users WHERE email=$1
        `, [email]);

    if (existUser.rows.length > 0) {
        throw new Error("User already exist with this email");
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(`
    INSERT INTO Users(name,email,password,phone,role) VALUES($1,$2,$3,$4,$5) RETURNING *
    `, [name, email, hashPassword, phone, role]);


    return result.rows[0];

}


export const authServices = {
    loginUser,
    signupUser
}
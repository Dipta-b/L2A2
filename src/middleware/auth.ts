import { NextFunction, Request, Response } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import config from '../config';
import { pool } from '../config/db';
const auth = (...role: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {


        const token = req.headers.authorization;
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "You have no token ",
            });
        }

        const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload;
        const user = await pool.query(`
    SELECT * FROM Users WHERE email=$1
    `, [decoded.email]);

        if (user.rows.length === 0) {
            throw new Error("User not found");
        }

        req.user = decoded;

        if (role.length && !role.includes(decoded.role)) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to access this resource"
            })
        }

        next();
    }

}

export default auth;
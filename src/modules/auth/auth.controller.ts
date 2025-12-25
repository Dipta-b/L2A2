import { Request, Response } from "express";
import { authServices } from "./auth.service";


const loginUser = async (req: Request, res: Response) => {
    try {

        const { email, password } = req.body;
        const result = await authServices.loginUser(email, password);


        if (result === null) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        });

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }


}

const signupUser = async (req: Request, res: Response) => {
    try {

        const { name, email, password, phone, role } = req.body;

        const result = await authServices.signupUser(name, email, password, phone, role);

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: result,
        });


    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}




export const authController = {
    loginUser,
    signupUser
}
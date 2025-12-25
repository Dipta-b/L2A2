import express from 'express';
import { Request, Response } from 'express';
import config from './config';
import initDB from './config/db';
import { userRoutes } from './modules/users/user.routes';
import { authRoutes } from './modules/auth/auth.route';


const app = express();
const port = config.port
app.use(express.json());

initDB();

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        message: "This is root route",
        path: req.path
    })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

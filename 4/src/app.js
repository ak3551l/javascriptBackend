import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));   // serve static files from public folder


// routes import

import userRouter from "./routes/user.routes.js";

//routes declaration  - we used before routes and controllers together but now we will separate them for better structure and maintainability
// app.get("/api/v1/users", getAllUsers);
app.use("/api/v1/users", userRouter); // it goes to user.routes.js


// http://localhost:8000/api/v1/users/register
export { app }
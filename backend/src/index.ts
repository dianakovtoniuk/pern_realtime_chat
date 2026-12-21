import express from "express";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.route.js";

import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cookieParser()); // for parsing cookies
app.use(express.json()); // for parsing application/json

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
	console.log("Server is running on port " + PORT);
});

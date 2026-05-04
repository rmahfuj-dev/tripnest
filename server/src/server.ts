import app from "./app";
import { connectDB } from "./config/db";
import dotenv from "dotenv";
dotenv.config();

const startServer = async () => {
  try {
    await connectDB();
    app.listen(process.env.PORT, () => {
      console.log(`Server is running at port ${process.env.PORT}`);
    });
  } catch (err) {
    console.log("Server can't be started");
  }
};
startServer();

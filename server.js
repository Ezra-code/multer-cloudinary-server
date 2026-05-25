import express from "express";
import cors from "cors";
import { imageRouter } from "./routes/images.js";

const PORT = 3000;
const app = express();

app.use(cors());
app.use(express.json());
app.use('/images', imageRouter)


app.listen(PORT, () => {
  console.log("System is running on port 3000");
});

import express from "express";
import { ENV } from "./config/env.js";

const app = express();
const PORT = ENV.PORT || 8001;

app.get("/", (req, res) => {
  res.send("<h1>Hello World</h1>");
});

app.listen(PORT, () => {
  console.log(`Server is Running On PORT: ${PORT}`);
});

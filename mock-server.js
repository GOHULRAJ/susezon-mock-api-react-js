import express from "express";
import apiMocker from "connect-api-mocker";
import cors from "cors";

const app = express();
const port = 1001;

app.use(cors());
app.use(express.json());

app.use("/api", apiMocker("mock-api"));

app.listen(port, () => {
  console.log(`Mock API running at http://localhost:${port}`);
});
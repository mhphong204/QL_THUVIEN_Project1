import cors from "cors";
import express from "express";
import { getConnection } from "./config/db.js";
//import cac route vao
import bookListRoutes from "./routes/bookListRoutes.js";
import loginRoutes from "./routes/loginRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import phieuMuonRoutes from "./routes/phieumuonRoutes.js";

const app = express();
const port = 3000;

// ✅ cho phép React truy cập API
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

//viet route vao day de frontend goi
app.use("/api/booklist", bookListRoutes);
app.use("/api/login", loginRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/phieumuon", phieuMuonRoutes);

app.listen(port, async () => {
  await getConnection();
  console.log(`🚀 Server is running at http://localhost:${port}`);
});

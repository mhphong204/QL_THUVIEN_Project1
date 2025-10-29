import express from "express";
import { 
  getAllBooks, 
  createBook, 
  updateBook, 
  deleteBook 
} from "../controllers/bookListController.js";

const router = express.Router();

router.get("/", getAllBooks);          // Lấy tất cả sách
router.post("/", createBook);         // Thêm sách
router.put("/:id", updateBook);       // Sửa sách
router.delete("/:id", deleteBook);    // Xóa sách

export default router;


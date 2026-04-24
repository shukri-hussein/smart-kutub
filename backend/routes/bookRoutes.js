import express from "express";
import {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook
} from "../controllers/bookController.js";

import { protect, isAdminOrEditor } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getBooks);
router.get("/:id", getBookById);

router.post("/", protect, isAdminOrEditor, createBook);
router.put("/:id", protect, isAdminOrEditor, updateBook);
router.delete("/:id", protect, isAdminOrEditor, deleteBook);

export default router;
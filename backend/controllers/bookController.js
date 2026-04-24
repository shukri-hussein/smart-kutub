import Book from "../models/Book.js";


// ➕ CREATE BOOK (Admin / Editor)
export const createBook = async (req, res) => {
  try {
    const { title, author, description, category, pdfUrl } = req.body;

    const book = await Book.create({
      title,
      author,
      description,
      category,
      pdfUrl,
      createdBy: req.user.id // from auth middleware
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 📖 GET ALL BOOKS (Public)
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("createdBy", "name email");
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔍 GET SINGLE BOOK
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate("createdBy", "name");

    if (!book) return res.status(404).json({ message: "Book not found" });

    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ✏️ UPDATE BOOK (Admin / Editor)
export const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) return res.status(404).json({ message: "Book not found" });

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ❌ DELETE BOOK (Admin / Editor)
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) return res.status(404).json({ message: "Book not found" });

    await book.deleteOne();

    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
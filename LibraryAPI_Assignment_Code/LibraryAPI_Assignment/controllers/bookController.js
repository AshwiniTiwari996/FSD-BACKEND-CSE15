const mongoose = require("mongoose");
const Book = require("../models/Book");

// POST /api/books
exports.createBook = async (req, res, next) => {
  try {
    const { title, author, copies } = req.body;
    if (!title || !author || copies === undefined) {
      return res.status(400).json({ message: "title, author and copies are required" });
    }
    if (Number(copies) < 0 || Number.isNaN(Number(copies))) {
      return res.status(400).json({ message: "copies must be a non-negative number" });
    }
    const book = await Book.create({ title, author, copies });
    res.status(201).json(book);
  } catch (err) {
    if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
    next(err);
  }
};

// GET /api/books
exports.getBooks = async (req, res, next) => {
  try { res.status(200).json(await Book.find().sort({ createdAt: -1 })); }
  catch (err) { next(err); }
};

// GET /api/books/:id
exports.getBook = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (err) { next(err); }
};

// PUT /api/books/:id
exports.updateBook = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const allowed = ["title", "author", "copies"];
    const updates = {};
    for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
    if (updates.copies !== undefined && (Number.isNaN(Number(updates.copies)) || Number(updates.copies) < 0)) {
      return res.status(400).json({ message: "copies must be a non-negative number" });
    }
    const book = await Book.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") return res.status(400).json({ message: err.message });
    next(err);
  }
};

// DELETE /api/books/:id
exports.deleteBook = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book deleted successfully", book });
  } catch (err) { next(err); }
};

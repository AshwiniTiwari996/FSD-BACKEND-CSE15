const mongoose = require("mongoose");
const Book = require("../models/Book");
const Issue = require("../models/Issue");

// POST /api/issues
exports.issueBook = async (req, res, next) => {
  try {
    const { studentName, bookId } = req.body;
    if (!studentName || !bookId) return res.status(400).json({ message: "studentName and bookId are required" });
    if (!mongoose.isValidObjectId(bookId)) return res.status(400).json({ message: "Invalid bookId" });

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.copies < 1) return res.status(400).json({ message: "No copies available for this book" });

    // Reduce copies only after validating the book.
    book.copies -= 1;
    await book.save();
    const issue = await Issue.create({ studentName, bookId });
    res.status(201).json({ message: "Book issued successfully", issue });
  } catch (err) {
    if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
    next(err);
  }
};

// GET /api/issues (includes populated book details)
exports.getIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find().populate("bookId", "title author copies").sort({ createdAt: -1 });
    res.status(200).json(issues);
  } catch (err) { next(err); }
};

// PUT /api/issues/:id/return
exports.returnBook = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid issue ID" });
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: "Issue record not found" });
    if (issue.status === "Returned") return res.status(400).json({ message: "This book has already been returned" });

    const book = await Book.findById(issue.bookId);
    if (!book) return res.status(404).json({ message: "Associated book not found" });

    book.copies += 1;
    await book.save();
    issue.status = "Returned";
    await issue.save();
    res.status(200).json({ message: "Book returned successfully", issue });
  } catch (err) { next(err); }
};

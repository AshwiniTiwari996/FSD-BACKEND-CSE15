# Library Management API

Stack: Node.js, Express.js, MongoDB, Mongoose.

## Included assignment modules
- **Module 1 – Book management:** create, list, get one, update and delete books.
- **Module 2 – Issue and return:** issue a book, list issue records with book details, return a book.
- **Module 3:** The supplied assignment PDF has no Module 3 section or Module 3 API requirements. Do not submit invented Module 3 endpoints; ask your instructor / share the missing page if Module 3 is in another document.

## Requirements
Install Node.js (LTS), MongoDB Community Server (or use MongoDB Atlas), and Postman.

## Run locally
1. Extract this ZIP and open the `LibraryAPI_Assignment` folder in VS Code.
2. Open a terminal in that folder.
3. Run `npm install`.
4. Copy `.env.example` to a new file named `.env`.
5. Keep the default local connection string, or replace `MONGO_URI` with your MongoDB Atlas connection string.
6. Start MongoDB locally if using the local connection string.
7. Run `npm run dev` (or `npm start`).
8. Expected terminal messages: `MongoDB connected` and `Server running on http://localhost:5000`.
9. Open `http://localhost:5000/`; you should see a running message.

## Postman testing
Set base URL to `http://localhost:5000`. Select **Body → raw → JSON** for POST/PUT requests.

### Module 1 – Books
| Method | URL | JSON body |
|---|---|---|
| POST | `/api/books` | `{"title":"Wings of Fire","author":"A. P. J. Abdul Kalam","copies":3}` |
| GET | `/api/books` | none |
| GET | `/api/books/BOOK_ID` | none; replace BOOK_ID with `_id` from POST |
| PUT | `/api/books/BOOK_ID` | `{"title":"Wings of Fire - Updated","author":"A. P. J. Abdul Kalam","copies":4}` |
| DELETE | `/api/books/BOOK_ID` | none |

### Module 2 – Issue and return
| Method | URL | JSON body |
|---|---|---|
| POST | `/api/issues` | `{"studentName":"Rahul","bookId":"BOOK_ID"}` |
| GET | `/api/issues` | none |
| PUT | `/api/issues/ISSUE_ID/return` | none; replace ISSUE_ID with `_id` from issue POST |

### Important checks
- Issue a book only when its `copies` is at least 1. Copies decrease by 1.
- Return increases copies by 1 and changes status to `Returned`.
- Trying to return the same issue twice gives HTTP 400.
- Try invalid IDs (400), unknown valid IDs (404), missing required fields / negative copies (400).
- Successful create operations return 201; successful reads/updates/deletes/returns return 200. Unexpected server errors return 500.

## GitHub submission (public repository)
1. Sign in to GitHub and create a **Public** repository named `LibraryAPI_Section_RollNo` (replace `Section` and `RollNo` with your actual details).
2. Do not initialize it with a README if you already have this project's README.
3. In the VS Code terminal, run these commands from the project folder:

```bash
git init
git add .
git commit -m "Complete Library Management API assignment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/LibraryAPI_Section_RollNo.git
git push -u origin main
```

4. Replace `YOUR_USERNAME` in the remote URL with your GitHub username.
5. Confirm the GitHub repository shows `server.js`, `models`, `controllers`, `routes`, `README.md`, and `.gitignore`.
6. Confirm `node_modules` and `.env` are NOT uploaded. `.gitignore` excludes both.
7. Copy the public repository URL and submit it to your instructor.

## Common errors
- **MongoDB connection failed:** check MongoDB service is running and `MONGO_URI` is correct.
- **Cannot find module:** run `npm install` in the project folder.
- **EADDRINUSE:** another app uses port 5000; stop it or change `PORT` in `.env`.
- **Cast to ObjectId failed:** use the exact `_id` returned by MongoDB/Postman, not a book title.

## Folder structure
```
LibraryAPI_Assignment/
  controllers/
    bookController.js
    issueController.js
  models/
    Book.js
    Issue.js
  routes/
    bookRoutes.js
    issueRoutes.js
  .env.example
  .gitignore
  package.json
  README.md
  server.js
```

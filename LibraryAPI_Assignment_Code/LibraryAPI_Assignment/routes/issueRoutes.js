const router = require("express").Router();
const controller = require("../controllers/issueController");

router.post("/", controller.issueBook);
router.get("/", controller.getIssues);
router.put("/:id/return", controller.returnBook);

module.exports = router;

const express = require("express");
const router = express.Router({ mergeParams: true });
console.log("REVIEW ROUTE LOADED");
const wrapAsync = require("../utils/wrapAsync");

const { validateReview, isloggedin, isReviewAuthor } = require("../middleware.js");

// ✅ import controller
const reviewController = require("../controller/review");

// CREATE REVIEW
router.post(
  "/",
  isloggedin,
  validateReview,
  wrapAsync(reviewController.createReview)
);

// DELETE REVIEW
router.delete(
  "/:reviewId",
  isloggedin,
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview)
);

module.exports = router;
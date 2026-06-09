// const express = require("express");
// const router = express.Router();

// console.log("USER ROUTE LOADED");

// const passport = require("passport");
// const { saveRedirectUrl } = require("../middleware.js");

// // ✅ import controller
// const userController = require("../controller/users");

// // ================= SIGNUP =================
// router.get("/signup", userController.renderSignup);

// router.post("/signup", userController.signup);

// // ================= LOGIN =================
// router.get("/login", userController.renderLogin);

// router.post(
//   "/login",
//   saveRedirectUrl,
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: true
//   }),
//   userController.login
// );

// // ================= LOGOUT =================
// router.get("/logout", userController.logout);

// module.exports = router;
const express = require("express");
const router = express.Router();

console.log("USER ROUTE LOADED");

const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

// controller
const userController = require("../controller/users");


// ================= SIGNUP =================
router.route("/signup")
  .get(userController.renderSignup)
  .post(userController.signup);


// ================= LOGIN =================
router.route("/login")
  .get(userController.renderLogin)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true
    }),
    userController.login
  );


// ================= LOGOUT =================
router.get("/logout", userController.logout);


module.exports = router;
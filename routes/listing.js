// const express = require("express");
// const router = express.Router();

// console.log("LISTING ROUTE LOADED"); 
// const ExpressError = require("../utils/ExpressError");
// // ✅ Correct paths
// const wrapAsync = require("../utils/wrapAsync");
// const Listing = require("../models/listing");
// const {isloggedin,isOwner,validateListing} = require("../middleware.js");

// // ✅ Import middleware (DON'T redefine it)

// const {listingSchema , reviewschema} = require("../schema.js");
// //controllers-
// const listingController =require("../controller/listing.js");
// // ===================== ROUTES ===================== //

// // INDEX
// router.get("/", wrapAsync(listingController.index));

// // NEW
// router.get("/new",isloggedin, listingController.renderNewForm
// );

// // CREATE
// router.post("/", isloggedin,validateListing, wrapAsync(listingController.createListing));

// // SHOW
// router.get("/:id", wrapAsync(listingController.showListing));

// // EDIT
// router.get("/:id/edit",isloggedin,isOwner, wrapAsync(listingController.renderEditform));


// // UPDATE
// router.put("/:id", isloggedin,isOwner, validateListing, wrapAsync(listingController.updateListing));

// // DELETE
// router.delete("/:id",isloggedin,isOwner, wrapAsync(listingController.destroyListing));

// module.exports = router;
const express = require("express");
const router = express.Router();
const multer = require("multer");
const {storage} =require("../cloudcongig.js")
const upload = multer({
 storage});
  
console.log("LISTING ROUTE LOADED");

// utils & middleware
const wrapAsync = require("../utils/wrapAsync");
const { isloggedin, isOwner, validateListing } = require("../middleware.js");

// controller
const listingController = require("../controller/listing.js");


// ===================== ROUTES ===================== //

// INDEX + CREATE
router.route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isloggedin,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(listingController.createListing)
  );
  //MULTER
  // post((req,res)=>{
  //   res.send(req.file);
  // });



// NEW
router.get(
  "/new",
  isloggedin,
  listingController.renderNewForm
);


// SHOW + UPDATE + DELETE
router.route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isloggedin,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  
  .delete(
    isloggedin,
    isOwner,
    wrapAsync(listingController.destroyListing)
  );


// EDIT
router.get(
  "/:id/edit",
  isloggedin,
  isOwner,
  wrapAsync(listingController.renderEditform)
);


module.exports = router;
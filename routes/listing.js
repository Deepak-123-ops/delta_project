const express=require("express");
const router=express.Router();
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema, reviewSchema}=require("../schema.js");
const {isLoggedIn , isOwner, validateListing}= require("../middleware.js");
const listingController= require("../controllers/listings.js");
const multer= require("multer");
const {storage} = require("../cloudConfig.js");
const upload=multer( {storage} );
const listings = require("../controllers/listings.js");

router.get("/search", listings.searchListing);
//New Route
router.get("/new",isLoggedIn, listingController.renderNewForm);
router.get("/:id", listings.showListing);

//Index Route and Create Route combining
router.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,  
    upload.single('listing[image]') , 
    validateListing,
    wrapAsync(listingController.createListing) ,
);

//Show Route , Update Route and Delete Route combing
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn, isOwner,upload.single('listing[image]'), validateListing,wrapAsync(listingController.updateListing))
.delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

 //Edit Route
 router.get("/:id/edit",isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

 module.exports=router;
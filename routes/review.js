const express=require("express");
const router=express.Router({mergeParams: true});
const wrapAsync=require("../util/wrapAsync.js");
const ExpressError=require("../util/ExpressError.js");

const Review=require("../models/review.js");// Accessing review.js from models folder
const Listing=require("../models/listing.js");// Accessing listing.js from modules folder
const {validateReview, isLoggedIn, isReviewAuthor}= require("../middleware.js");//Accessing validate review schema from middleware.js file

const reviewController= require("../controllers/reviews.js");

//Reviews Post route
router.post("/", validateReview, isLoggedIn, wrapAsync(reviewController.createReview));

//Deleting Review route
router.delete("/:reviewId", isLoggedIn,isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports=router;
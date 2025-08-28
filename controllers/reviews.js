const Review=require("../models/review.js");// Accessing review.js from models folder
const Listing=require("../models/listing.js");// Accessing listing.js from modules folder

module.exports.createReview=async(req,res)=>{
    console.log(req.params.id);
   let listing=await Listing.findById(req.params.id);
   let  newReview= new Review(req.body.review);
   newReview.author=req.user._id;//new review author will be the same person as the user
   listing.reviews.push(newReview);
   await newReview.save();
   await listing.save();
   req.flash("success","new review added");
   res.redirect(`/listings/${listing._id}`); 
};

module.exports.destroyReview=async(req,res)=>{
    let { id, reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","review deleted");
    res.redirect(`/listings/${id}`);
};
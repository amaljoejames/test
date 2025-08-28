const Listing=require("./models/listing.js");
const Review=require("./models/review.js");
const ExpressError=require("./util/ExpressError.js");//👈required express error
const { listingSchema, reviewSchema }=require("./schema.js");//👈required listing and review shema

module.exports.isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","you must be logged in to create listing");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl=(req,res,next)=>{
    if (req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};

//Checking if the current user is the same as the listing owner. 
module.exports.isOwner= async(req,res,next)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);   
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error","You are not the owner of this listing");
        return res.redirect(`/listings/${id}`); //if we dont return then the rest of the funtion will be executed 
        }                                       // hence the listing woould have been updated 
    next();
};

//Validation for Listing Schema (Middleware)
module.exports.validateListing= (req,res,next)=>{
    let { error }=listingSchema.validate(req.body);      
        if (error) {
            let errMsg= error.details.map((el)=> el.message).join(",");
            throw new ExpressError(400, errMsg);
          }
        else{
            next();
        }  
}

//Validation for Review Schema (Middleware)
module.exports.validateReview=(req,res,next)=>{
    let { error }=reviewSchema.validate(req.body);      
        if (error) {
            let errMsg= error.details.map((el)=> el.message).join(",");
            throw new ExpressError(400, errMsg);
          }
        else{
            next();
        }  
}

//Checking if the current user is the same as the listing owner. 
module.exports.isReviewAuthor= async(req,res,next)=>{
    let {id, reviewId}=req.params;
    let review=await Review.findById(reviewId);   
    if(!review.author._id.equals(res.locals.currUser._id)){
        req.flash("error","You are not the author of this review");
        return res.redirect(`/listings/${id}`); //if we dont return then the rest of the funtion will be executed 
        }                                       // hence the listing woould have been updated 
    next();
};
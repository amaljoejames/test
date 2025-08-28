// const Joi = require("joi");

// // Listing schema validation
// module.exports.listingSchema = Joi.object({
//     listing: Joi.object({
//         title: Joi.string().required(),
//         description: Joi.string().required(),
//         price: Joi.number().required().min(0),
        
//         // Image as an object instead of string
//         image: Joi.object({
//             url: Joi.string().uri().required(),      // Image URL
//             filename: Joi.string().required()        // Filename from upload/cloud storage
//         }).required(),

//         location: Joi.string().required(),
//         country: Joi.string().required()
//     }).required()
// });


// module.exports.listingSchema=Joi.object({

//     listing: Joi.object({
//         title:Joi.string().required(),
//         description: Joi.string().required(),
//         location: Joi.string().required(),
//         country: Joi.string().required(),
//         price: Joi.number().required().min(0),
//         image: Joi.string().allow("",null)
//     }).required()
   
// });

const Joi = require('joi');

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        location: Joi.string().required(),
        country: Joi.string().required(),
        price: Joi.number().required().min(0),
        // image: Joi.object({
        //     url: Joi.string().allow("", null)
        // }).required()
    }).required()
});

module.exports.reviewSchema=Joi.object({
    review:Joi.object({
            rating:Joi.number().required().min(1).max(5),
            comment:Joi.string().required(),
    }).required(),
});



const express=require("express");
const router=express.Router();

//Posts
//Index 
router.get("/", (req,res)=>{
    res.send("Get for post");
});

//Show 
router.get("/:id", (req,res)=>{
    res.send("Get for show post id");
});

//Post
router.post("/", (req,res)=>{
    res.send("Post for post");
});

//DELETE
router.delete("/:id", (req,res)=>{
    res.send("DELETE for post");
});




module.exports=router;
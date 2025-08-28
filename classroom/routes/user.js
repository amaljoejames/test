const express=require("express");
const router=express.Router();

//Users
//Index user 
router.get("/", (req,res)=>{
    res.send("Get for users");
});

//Show user
router.get("/:id", (req,res)=>{
    res.send("Get for show users id");
});

//Post user 
router.post("/", (req,res)=>{
    res.send("Post for users");
});

//DELETE user 
router.delete("/:id", (req,res)=>{
    res.send("DELETE for users");
});

module.exports=router;
const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../models/user.js");
const wrapAsync = require("../util/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

//Router. route contains (render sign up form & Sign up route)
router.route("/signup")
    .get( userController.renderSignUpForm)
    .post( wrapAsync(userController.signup));

////Router. route contains (render login form & login route)
router.route("/login")
    .get( userController.renderLoginForm)
    .post( saveRedirectUrl, passport.authenticate("local", { failureRedirect: '/login', failureFlash: true }), userController.login);

//Logout
router.get("/logout", userController.logout);

module.exports = router;

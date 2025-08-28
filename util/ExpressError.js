// class ExpressError extends Error {
//     constructor(message, statusCode) {
//         super();  
//         this.statusCode = statusCode;
//         this.message = message;
//     }
// }

// module.exports = ExpressError;
class ExpressError extends Error {
    constructor(statusCode, message) {
        super(message); // sets this.message internally
        this.statusCode = statusCode;
    }
}

module.exports = ExpressError;

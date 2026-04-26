const jwt = require("jsonwebtoken");

//////////////////////////////
// VERIFY TOKEN MIDDLEWARE
// Checks if user is logged in
//////////////////////////////

const verifyToken = (req, res, next) => {
    try {
        // Get token from request header
        const token = req.header("Authorization");

        // If no token found
        if (!token) {
            return res.status(401).json({
                message: "Access denied. No token provided."
            });
        }

        // Verify token using secret key
        const decoded = jwt.verify(token, "dnoc_secret_key");

        // Save decoded user info into request
        req.user = decoded;

        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid token"
        });
    }
};

//////////////////////////////
// ROLE CHECK MIDDLEWARE
// Restricts access by role
//////////////////////////////

const allowRoles = (...roles) => {
    return (req, res, next) => {

        // Check if user's role is allowed
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access forbidden. Insufficient permissions."
            });
        }

        next();
    };
};

module.exports = {
    verifyToken,
    allowRoles
};
const mongoose = require("mongoose");

//////////////////////////////
// USER MODEL (DNOC SYSTEM)
// Defines all system users:
// Manager, NOC staff, Team Leaders, Technicians
//////////////////////////////

const userSchema = new mongoose.Schema({

    //////////////////////////////
    // BASIC IDENTITY INFORMATION
    //////////////////////////////

    name: {
        type: String,
        required: true
    },

    workId: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    //////////////////////////////
    // AUTHENTICATION
    //////////////////////////////

    password: {
        type: String,
        required: true
    },

    //////////////////////////////
    // SYSTEM ROLE (ACCESS CONTROL)
    //////////////////////////////
    role: {
        type: String,
        enum: [
            "manager", 
            "noc_staff", 
            "team_leader", 
            "technician"
        ],
        required: true
    },

    //////////////////////////////
    // LOCATION HIERARCHY
    //////////////////////////////

    // Region is broader area grouping (future scalability)
    region: {
        type: String,
        default: "Dodoma"
    },

    // District controls operational assignment area
    district: {
        type: String,
        enum: [
            "dodoma_urban",
            "kondoa",
            "kongwa",
            "mpwapwa",
            "singida_urban",
            "manyoni",
            "iramba"
        ],
        required: true
    },

    //////////////////////////////
    // STAFF AVAILABILITY STATUS
    //////////////////////////////
    status: {
        type: String,
        enum: [
            "active", 
            "sick", 
            "leave", 
            "inactive"
        ],
        default: "active"
    },

    //////////////////////////////
    // SYSTEM TRACKING
    //////////////////////////////
    createdAt: {
        type: Date,
        default: Date.now
    }
});

//////////////////////////////
// EXPORT USER MODEL
//////////////////////////////
module.exports = mongoose.model("User", userSchema);
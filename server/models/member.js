//server/models/member.js
const mongoose = require("mongoose");
const memberSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  // ADD THESE FIELDS FOR OTP PASSWORD RESET
  resetOTP: {
    type: String,
    default: null,
  },
  resetOTPExpires: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
const MemberModel = mongoose.model("Member", memberSchema);
module.exports = MemberModel;

const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required to register"],
  },
  email: {
    type: String,
    required: [true, "Email is required to register"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Password is required to register"],
  },
});

const User = mongoose.model("User", userSchema);
module.exports = User;

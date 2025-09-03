const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    });
    res.status(201).json({
      status: "success",
      data: {
        user: newUser,
      },
    });
  } catch (e) {
    console.log(e);

    res.status(401).json({
      status: "failed",
      message: e.message,
    });
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "email not found",
      });
    }

    const isMatched = await bcrypt.compare(password, user.password);

    if (isMatched) {
      res.status(201).json({
        status: "success",
        data: {
          user,
        },
      });
    } else {
      return res.status(401).json({
        status: "error",
        message: "wrong password",
      });
    }
  } catch (e) {
    console.log(e);

    res.status(500).json({
      status: "failed",
      message: e.message,
    });
  }
};

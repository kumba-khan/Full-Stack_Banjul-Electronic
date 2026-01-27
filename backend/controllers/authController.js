import bcrypt from "bcryptjs";
import User from "../models/User.js";

// Show login page
export const showLogin = (req, res) => {
  res.render("auth/login", {
    layout: false, // disables main.handlebars
    title: "Login",
  });
};

// Handle login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      req.flash("error", "Invalid email or password");
      return res.redirect("/auth/login");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.flash("error", "Invalid email or password");
      return res.redirect("/auth/login");
    }

    // Store user in session
    req.session.user = {
      id: user._id,
      username: user.username,
      email: user.email,
    };

    req.flash("success", "Login successful");
    res.redirect("/"); // redirect to dashboard
  } catch (error) {
    console.error(error);
    req.flash("error", "Login failed");
    res.redirect("/auth/login");
  }
};

// Logout
export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/auth/login");
  });
};

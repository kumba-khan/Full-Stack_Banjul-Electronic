import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "./models/User.js";
import connectDB from "./config/db.js";

dotenv.config();
await connectDB();

// const email = "admin@banjulelectronics.com";
// const plainPassword = "admin123";

const email = "kumbakhan21@gmail.com";
const plainPassword = "Kk3467995";

const existing = await User.findOne({ email });
if (existing) {
  console.log("Admin already exists:", email);
  process.exit(0);
}

const hashedPassword = await bcrypt.hash(plainPassword, 10);

await User.create({
  username: "Admin",
  email,
  password: hashedPassword,
});

console.log(" Admin created!");
console.log("Email:", email);
console.log("Password:", plainPassword);
process.exit(0);

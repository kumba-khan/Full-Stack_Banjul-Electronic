import express from "express";
import session from "express-session";
import flash from "connect-flash";
import methodOverride from "method-override";
import MongoStore from "connect-mongo";

import dotenv from "dotenv";
import { engine } from "express-handlebars";

import authRoutes from "./backend/routes/authRoutes.js";
import categoryRoutes from "./backend/routes/categoryRoutes.js";
import productRoutes from "./backend/routes/productRoutes.js";
import orderRoutes from "./backend/routes/orderRoutes.js";
import inventoryRoutes from "./backend/routes/inventoryRoutes.js";
import dashboardRoutes from "./backend/routes/dashboardRoutes.js";
import { protect } from "./backend/middleware/authMiddleware.js";

dotenv.config();

import connectDB from "./backend/config/db.js";
await connectDB();

const app = express();

// Parsers
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

// Sessions + flash
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 3600000 },
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: "sessions", // optional: name of collection
      ttl: 3600, // session lifetime in seconds (1 hour)
    }),
  }),
);
app.use(flash());

// Flash globals
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.user = req.session.user || null;
  next();
});

// Handlebars
app.engine(
  "handlebars",
  engine({
    defaultLayout: "main",
    layoutsDir: "frontend/views/layouts",
    partialsDir: "frontend/views/partials",
    helpers: {
      eq: (a, b) => a === b,
      lte: (a, b) => a <= b,
    },
  }),
);
app.set("view engine", "handlebars");
app.set("views", "frontend/views");

// Static files
app.use(express.static("frontend/public"));
app.get("/", (req, res) => {
  res.redirect("/dashboard");
});

// Routes
app.use("/auth", authRoutes);
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/inventory", inventoryRoutes);
app.use("/dashboard", protect, dashboardRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);

import express from "express";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import "./config/passport.js"; // passport strategies
import corsOption from "./corsOption.js";
const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOption));
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false },
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use((err, req, res, next) => {
  return res.status(400).json({
    success: false,
    message: err.message || "Something went wrong",
  });
});

export default app;

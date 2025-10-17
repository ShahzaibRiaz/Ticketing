import express from "express";

const router = express.Router();

router.get("/users/currentuser", (req, res) => {
  res.send("Hi there!");
});

export { router as currentUserRouter };

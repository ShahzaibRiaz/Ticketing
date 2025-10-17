import express from "express";

const router = express.Router();

router.get("/users/signin", (req, res) => {
  res.send("Sign In");
});

export { router as signInRouter };

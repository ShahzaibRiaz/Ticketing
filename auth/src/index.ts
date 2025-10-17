import express from "express";
import { currentUserRouter } from "./routes/current-user.js";
import { signInRouter } from "./routes/signin.js";
import { signUpRouter } from "./routes/signup.js";
import { signoutRouter } from "./routes/signout.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { NotFoundError } from "./errors/not-found-error.js";

const app = express();

console.log("Starting Auth Service...");
app.use(express.json());

app.use("/api", currentUserRouter);
app.use("/api", signInRouter);
app.use("/api", signUpRouter);
app.use("/api", signoutRouter);

app.all("/{*any}", async (req, res, next) => {
  next(new NotFoundError());
});

app.use(errorHandler);

const server = app.listen(3000, () => {
  console.log("Auth service is running on port 3000..");
});

server.on("error", (err) => {
  console.error(err);
});

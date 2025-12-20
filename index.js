import express from "express";
import path from "path";
import { router as urlRouter } from "./routes/urlRoutes.js";
import { router as userRouter } from "./routes/userRoutes.js";
import { router as staticRouter } from "./routes/staticRoutes.js";
import "dotenv/config";
import { connectDB } from "./utils/db.js";
import URL from "./models/urlModel.js";
import cookieParser from "cookie-parser";
import { isAuthenticated, isUserLoggedIn } from "./middlewares/auth.js";

const app = express();
const PORT = 8000;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

await connectDB();

// Global Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use("/api/url", isUserLoggedIn, urlRouter);
app.use("/", isAuthenticated, staticRouter);
app.use("/api/user", userRouter);

app.get("/url/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const urlData = await URL.findOneAndUpdate(
    { shortUrl: shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } }
  );

  console.log(urlData);
  if (!urlData) {
    return res.status(404).send("Short URL not found");
  }

  return res.redirect(urlData.redirectUrl);
});

app.listen(PORT, () => console.log(`Server is running on PORT: ${PORT}`));

import express from "express";
import { router as urlRouter } from "./routes/urlRoutes.js";
import "dotenv/config";
import { connectDB } from "./utils/db.js";
import URL from "./models/urlModel.js";

const app = express();
const PORT = 8000;

connectDB();

app.use(express.json());

app.use("/api/url", urlRouter);

app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const urlData = await URL.findOneAndUpdate(
    { shortUrl: shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } }
  );

  console.log(urlData);

  return res.redirect(urlData.redirectUrl);
});

app.listen(PORT, () => console.log(`Server is running on PORT: ${PORT}`));

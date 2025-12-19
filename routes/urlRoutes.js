import express from "express";
import {
  generateShortUrl,
  getAnalytics,
} from "../controllers/urlController.js";

export const router = express.Router();

router.post("/", generateShortUrl);

router.get("/analytics/:shortId", getAnalytics);

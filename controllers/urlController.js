import { nanoid } from "nanoid";
import URL from "../models/urlModel.js";

export const generateShortUrl = async (req, res) => {
  const body = req.body;

  if (!body.url) return res.status(400).json({ error: "Url is required!" });
  const shortId = nanoid(10);
  await URL.create({
    shortUrl: shortId,
    redirectUrl: body.url,
    visitHistory: [],
    createdBy: req.user._id,
  });

  return res.render("home", { id: shortId });

  //return res.status(201).json({ urlId: shortId });
};

export const getAnalytics = async (req, res) => {
  const shortId = req.params.shortId;

  const result = await URL.findOne({ shortUrl: shortId });

  return res.status(200).json({
    noOfVisits: result.visitHistory.length,
    analytics: result.visitHistory,
  });
};

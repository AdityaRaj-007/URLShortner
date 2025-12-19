import mongoose, { Schema } from "mongoose";

const urlSchema = new Schema(
  {
    shortUrl: { type: String, require: true, unique: true },
    redirectUrl: { type: String, require: true },
    visitHistory: [{ timestamp: { type: Number } }],
  },
  { timestamps: true }
);

const URL = mongoose.model("url", urlSchema);

export default URL;

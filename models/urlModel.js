import mongoose, { Schema } from "mongoose";
import { type } from "os";

const urlSchema = new Schema(
  {
    shortUrl: { type: String, require: true, unique: true },
    redirectUrl: { type: String, require: true },
    visitHistory: [{ timestamp: { type: Number } }],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
  },
  { timestamps: true }
);

const URL = mongoose.model("url", urlSchema);

export default URL;

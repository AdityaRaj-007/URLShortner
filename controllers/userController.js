import { User } from "../models/userModel.js";
import { v4 as uuidv4 } from "uuid";

export const userSignUp = async (req, res) => {
  const { name, email, password } = req.body;

  await User.create({
    name,
    email,
    password,
  });

  return res.redirect("/");
};

export const userLogin = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (!user)
    return res.render("login", { error: "Invalid Email or Password!" });

  return res.redirect("/");
};

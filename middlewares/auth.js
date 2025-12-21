import { getUser } from "../services/auth.js";

export const isUserLoggedIn = async (req, res, next) => {
  const userUid = req.cookies?.uid;

  if (!userUid) return res.redirect("/login");

  const user = getUser(userUid);

  if (!user) return res.redirect("/login");

  req.user = user;

  next();
};

export const isAuthenticated = async (req, res, next) => {
  const userUid = req.cookies?.uid;
  //console.log(userUid);
  const user = getUser(userUid);
  //console.log(user);
  req.user = user;
  next();
};

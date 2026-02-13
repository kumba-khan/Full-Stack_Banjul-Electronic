export const protect = (req, res, next) => {
  if (req.session.user) {
    req.user = req.session.user;
    return next();
  }

  req.flash("error", "Please login first");
  res.redirect("/auth/login");
};

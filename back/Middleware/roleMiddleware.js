const isEmployer = (req, res, next) => {
  if (req.user && req.user.role === "employer") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Employer role required." });
  }
};

const isSeeker = (req, res, next) => {
  if (req.user && req.user.role === "seeker") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Seeker role required." });
  }
};

const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Admin role required." });
  }
};

const isEmployerOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === "employer" || req.user.role === "admin")) {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Employer or Admin role required." });
  }
};

export { isEmployer, isSeeker, isAdmin, isEmployerOrAdmin }; 
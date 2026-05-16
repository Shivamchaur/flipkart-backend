import User from "../models/usermodel.js";

const adminOnly = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user || !user.isAdmin) {
      return res.status(403).json("Admin access denied");
    }
    next();
  } catch (error) {
    return res.status(500).json("Server error");
  }
};

export default adminOnly;
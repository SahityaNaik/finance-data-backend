import User from "../models/User.js";

// @desc Get all users
// @route GET /api/users
// @access Private (Admin)
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update user (role and status)
// @route PATCH /api/users/:id
// @access Private (Admin)
export const updateUserByAdmin = async (req, res) => {
  try {
    const { role, isActive } = req.body;
    const user = await User.findById(req.params.id);

    if (user) {
      if (role) {
        const validRoles = ["admin", "analyst", "viewer"];
        if (!validRoles.includes(role)) {
          return res.status(400).json({
            message: "Invalid role. Role must be admin, analyst, or viewer.",
          });
        }
        user.role = role;
      }
      user.isActive = isActive !== undefined ? isActive : user.isActive;

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        isActive: updatedUser.isActive,
      });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

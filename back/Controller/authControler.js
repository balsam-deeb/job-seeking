import jwt from "jsonwebtoken";
import User from "../Models/UserModel.js";
import multer from "multer";
import path from "path";

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

// إعداد التخزين للصور
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

export const upload = multer({ storage: storage });

export const signup = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone, role } = req.body;
    let profileImage;
    if (req.file) {
      profileImage = req.file.path;
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    const newUser = new User({
      ...req.body,
      profileImage: profileImage,
    });
    await newUser.save();
    const token = generateToken(newUser._id);
    res.status(201).json({ message: newUser, token });
  } catch (error) {
    res.status(500).json({ message: `Signup error: ${error.message}` });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: "Invalid email or password" });

    const token = generateToken(user._id);
    res.status(200).json({ message: "Login successful", token , user});
  } catch (err) {
    res.status(500).json({ message: `Login error: ${err.message}` });
  }
};

export const getProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // جلب بيانات المستخدم الكاملة من قاعدة البيانات
    const user = await User.findById(req.user.id).select("-password"); // استثنِ كلمة المرور

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

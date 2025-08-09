import User from "../Models/UserModel.js";
import bcrypt from "bcryptjs";
import multer from "multer";
import path from "path";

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

export const getUsers = async (req, res) => {
  try {
    const users = await User.find({role : "seeker"});
    res.status(200).send(users);
  } catch (error) {
    res.status(500).send(`Data error... ${error}`);
  }
};
export const getUser = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);

    if (!book) {
      res.status(400).json("Not Found");
    } else {
      res.status(200).json(book);
    }
  } catch (error) {
    res.status(500).send(`Data error ${error}`);
  }
};
export const createUser = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone, role, active } =
      req.body;
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    const newUser = new User(req.body);
    const save = await newUser.save();
    res.status(201).send("saved");
  } catch (error) {
    res.status(500).send(`Data error ${error}`);
  }
};

export const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    let updateData = {
      role: req.body.role,
      active: req.body.active,
    };
    if (req.file) {
      updateData.profileImage = req.file.path;
    }
    const userEdit = await User.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );
    res.status(201).json("EDit done");
  } catch (error) {
    res.status(500).send(`the error is ${error}`);
  }
};
export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userDelete = await User.findByIdAndDelete(id);
    res.status(201).json("delete done");
  } catch (error) {
    res.status(500).send(`the error is ${error}`);
  }
};

export const updatePassword = async (req, res) => {
  try {
    const id = req.params.id;
    const userEdit = await User.findByIdAndUpdate(
      id,
      {
        password: await bcrypt.hash(req.body.password, 12),
      },
      {
        new: true,
        runValidators: true,
      }
    );
    res.status(201).json("EDit done");
  } catch (error) {
    res.status(500).send(`the error is ${error}`);
  }
};

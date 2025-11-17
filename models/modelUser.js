import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  _id: {
    type: String, // 👈 importante: ahora acepta tu UUID string
    required: true
  },
  username: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Role", // referencia a la colección Role
    required: true
  }
  , isVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
});

export default mongoose.model("User", userSchema);

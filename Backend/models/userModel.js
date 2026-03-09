import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, "This is required"] },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true, // Ensure email uniqueness
    lowercase: true, // Convert email to lowercase before saving
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: 6, // Minimum length requirement for password
  },
  avatar: {
    type: String,
    default: "", // Default avatar URL or path
  },
  resetPasswordToken: String,
  resetPasswordTokenExpires: Date,

  favourites: [
    {
      id: { type: String, required: true },
      name: String,
      artist: String,
      image: String,
      duration: String,
      audio: String,
    },
  ],
});

// Pre save function to hash password automatically before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare entered password with hashed password
userSchema.methods.comparePassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};
const User = mongoose.model("User", userSchema);
export default User;

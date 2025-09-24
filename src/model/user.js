const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/user")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
});

UserSchema.index({ email: 1 }, { unique: true });

const User = mongoose.model("User", UserSchema);

User.init()
  .then(() => console.log("Indexes ensured"))
  .catch(err => console.log("Index error:", err));

module.exports = User;
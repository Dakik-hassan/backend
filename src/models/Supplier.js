const mongoose = require("mongoose");

const supplierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Supplier name is required"],
    unique: true,
    trim: true,
    maxlength: [100, "Supplier name cannot exceed 100 characters"],
  },
  contact: {
    type: String,
    trim: true,
    maxlength: [50, "Contact cannot exceed 50 characters"],
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      "Please enter a valid email",
    ],
  },
  phone: {
    type: String,
    trim: true,
    maxlength: [20, "Phone number cannot exceed 20 characters"],
  },
  address: {
    type: String,
    trim: true,
    maxlength: [200, "Address cannot exceed 200 characters"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
supplierSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Index already created by unique: true in the schema
// supplierSchema.index({ name: 1 });

module.exports = mongoose.model("Supplier", supplierSchema);

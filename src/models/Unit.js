const mongoose = require("mongoose");

const unitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Unit name is required"],
    unique: true,
    trim: true,
    maxlength: [20, "Unit name cannot exceed 20 characters"],
  },
  abbreviation: {
    type: String,
    required: [true, "Unit abbreviation is required"],
    unique: true,
    trim: true,
    uppercase: true,
    maxlength: [5, "Abbreviation cannot exceed 5 characters"],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [100, "Description cannot exceed 100 characters"],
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
unitSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Indexes already created by unique: true in the schema
// unitSchema.index({ name: 1 });
// unitSchema.index({ abbreviation: 1 });

module.exports = mongoose.model("Unit", unitSchema);

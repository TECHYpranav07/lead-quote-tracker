const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    serviceType: { type: String, required: true, trim: true },
    quoteAmount: { type: Number, min: 0 },
    status: {
      type: String,
      enum: ["New", "Contacted", "Quoted", "Won", "Lost"],
      default: "New",
    },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);

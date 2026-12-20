const mongoose = require("mongoose");
const Lead = require("../models/Lead");

const leadStatuses = Lead.schema.path("status").enumValues;
const searchableFields = ["name", "contact", "serviceType", "notes"];

function isRequestBody(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isValidLeadId(id) {
  return mongoose.isObjectIdOrHexString(id);
}

async function getLeads(req, res) {
  const { status, q } = req.query;
  const filter = {};

  if (status !== undefined) {
    if (typeof status !== "string" || !leadStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid lead status" });
    }

    filter.status = status;
  }

  if (q !== undefined) {
    if (typeof q !== "string") {
      return res.status(400).json({ error: "Search query must be a string" });
    }

    const search = q.trim();
    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = searchableFields.map((field) => ({
        [field]: { $regex: escapedSearch, $options: "i" },
      }));
    }
  }

  const leads = await Lead.find(filter).sort({ createdAt: -1 });
  return res.json(leads);
}

async function createLead(req, res) {
  if (!isRequestBody(req.body)) {
    return res.status(400).json({ error: "Request body must be a JSON object" });
  }

  const lead = await Lead.create(req.body);
  return res.status(201).json(lead);
}

async function updateLead(req, res) {
  if (!isValidLeadId(req.params.id)) {
    return res.status(400).json({ error: "Invalid lead ID" });
  }
  if (!isRequestBody(req.body)) {
    return res.status(400).json({ error: "Request body must be a JSON object" });
  }

  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!lead) {
    return res.status(404).json({ error: "Lead not found" });
  }

  return res.json(lead);
}

async function deleteLead(req, res) {
  if (!isValidLeadId(req.params.id)) {
    return res.status(400).json({ error: "Invalid lead ID" });
  }

  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) {
    return res.status(404).json({ error: "Lead not found" });
  }

  return res.json({ message: "Lead deleted successfully" });
}

module.exports = { getLeads, createLead, updateLead, deleteLead };

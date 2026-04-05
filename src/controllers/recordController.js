import Record from "../models/Record.js";

// @desc Create record
// @route POST /api/records
// @access Private (Admin, Analyst)
export const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, notes } = req.body;

    // Validation
    if (amount === undefined || type === undefined || category === undefined) {
      return res.status(400).json({
        message: "Amount, type and category are required",
      });
    }

    // Amount check
    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({
        message: "Amount must be a positive number",
      });
    }

    // Type check
    if (!["income", "expense"].includes(type)) {
      return res.status(400).json({
        message: "Type must be income or expense",
      });
    }

    // Date check
    if (date && isNaN(Date.parse(date))) {
      return res.status(400).json({
        message: "Invalid date format",
      });
    }

    const record = await Record.create({
      user: req.user._id,
      amount,
      type,
      category: category.trim(),
      date,
      notes: notes ? notes.trim() : notes,
    });

    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all records (with filtering)
// @route GET /api/records
// @access Private (Admin, Analyst, Viewer)
export const getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    // Admin can see everything, others only see their own
    let filter = req.user.role === "admin" ? {} : { user: req.user._id };

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const records = await Record.find(filter).sort({ date: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get single record
// @route GET /api/records/:id
// @access Private (Admin, Analyst, Viewer)
export const getRecordById = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update record
// @route PATCH /api/records/:id
// @access Private (Admin)
export const updateRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    // Only owner or admin can update
    const isOwner = record.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const { amount, type, category, date, notes } = req.body;

    // Validation for updates
    if (amount !== undefined) {
      if (isNaN(amount) || amount <= 0) {
        return res
          .status(400)
          .json({ message: "Amount must be a positive number" });
      }
    }

    if (type !== undefined) {
      if (!["income", "expense"].includes(type)) {
        return res
          .status(400)
          .json({ message: "Type must be income or expense" });
      }
    }

    if (date && isNaN(Date.parse(date))) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    // Sanitization
    const updateData = { ...req.body };
    if (updateData.category) updateData.category = updateData.category.trim();
    if (updateData.notes) updateData.notes = updateData.notes.trim();

    const updatedRecord = await Record.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true },
    );

    res.json(updatedRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete record
// @route DELETE /api/records/:id
// @access Private (Admin)
export const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    // Only owner or admin can delete
    const isOwner = record.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await record.deleteOne();

    res.json({ message: "Record deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

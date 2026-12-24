const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register Student
exports.registerStudent = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    // Check all fields
    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check whether event exists
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event Not Found",
      });
    }

    // Check duplicate registration
    const existing = await Registration.findOne({
      rollNumber,
      eventId,
    });

    if (existing) {
      return res.status(400).json({
        message: "Already Registered",
      });
    }

    // Check available seats
    const count = await Registration.countDocuments({
      eventId,
    });

    if (count >= event.maxParticipants) {
      return res.status(400).json({
        message: "Event Is Full",
      });
    }

    // Create registration
    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });

    res.status(201).json({
      message: "Registration Successful",
      registration,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Already Registered",
      });
    }

    res.status(400).json({
      message: error.message,
    });
  }
};

// Get All Registrations
exports.getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().populate("eventId");

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

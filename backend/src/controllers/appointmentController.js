const Appointment = require("../models/Appointment");

exports.createAppointment = async (req,res) => {
    try {
        const { doctorId, date, time } = req.body;

        // Check if slot already booked for this doctor
        const existing = await Appointment.findOne({
            doctorId,
            date,
            time
        });

        if (existing) {
            return res.status(400).json({ message: "Slot already booked" });
        }

        const appointment = new Appointment({
            patientId: req.user.id,
            doctorId,
            date,
            time
        });

        await appointment.save();

        res.status(201).json({
            message: "Appointment booked successfully",
            appointment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user.id
    }).populate("doctorId" , "name email");

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching appointments" });
  }
};


exports.getAvailableSlots = async (req,res) => {
  const {date , doctorId} = req.query;
  if (!date || !doctorId) {
   return res.status(400).json({ message: "Date and doctorId are required" });
  }
  const allSlots = [
    "10:00", "10:30",
    "11:00", "11:30",
    "12:00", "12:30",
    "13:00", "13:30",
    "14:00", "14:30",
    "15:00", "15:30",
    "16:00", "16:30"
  ]

  const booked = await Appointment.find({date , doctorId});
  const bookedTimes = booked.map(a => a.time);

  const availableSlots = allSlots.filter(
    slot => !bookedTimes.includes(slot)
  );

  res.json(availableSlots);
}


exports.cancelAppointment = async (req,res) => {
  try {
    const {id} = req.params;

    const appointment = await Appointment.findOne({
      _id: id,
      patientId : req.user.id
    });

    if(!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    await Appointment.deleteOne({ _id: id });

    res.json({ message: "Appointment cancelled successfully" });
  } catch(err) {
    res.status(500).json({ message: "Error cancelling appointment" });
  }
}

exports.getDoctorAppointments = async (req,res) => {
  try {
    const appointments = await Appointment.find({
      doctorId: req.user.id
    }).populate("patientId", "name email");

    res.json(appointments);
  } catch(error) {
    res.status(500).json({ message: error.message });
  }
}

exports.markASCompleted = async (req,res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if(!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if(appointment.doctorId.toString() !== req.user.id) {
      return res.status(403).json({message : "UNauthorized"});
    }

    appointment.status = "Completed";

    await appointment.save();
    res.json({message : "Appointment marked as Completed"});

  } catch(error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllAppointments = async (req,res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate("doctorId","name email");

      res.json(appointments);
  }catch(error) {
    res.status(500).json({ message: error.message });
  }
}
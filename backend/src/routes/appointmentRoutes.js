const express = require("express");
const {createAppointment, getMyAppointments,getAvailableSlots,cancelAppointment, getDoctorAppointments, markASCompleted, getAllAppointments} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/",authMiddleware,createAppointment);
router.get("/my",authMiddleware,getMyAppointments);
router.get("/slots",authMiddleware,getAvailableSlots);
router.delete("/:id",authMiddleware,cancelAppointment);
router.get("/doctor",authMiddleware,getDoctorAppointments);
router.put("/complete/:id",authMiddleware,markASCompleted);
router.get("/all",authMiddleware,getAllAppointments);

module.exports = router;
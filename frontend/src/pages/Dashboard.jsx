import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getSlots,
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  getDoctors
} from "../services/api";

function Dashboard() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState("");
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await getDoctors();
      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAppointments = async () => {
    try {
      const res = await getMyAppointments();
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchSlots = async (selectedDate) => {
    try {
      const res = await getSlots(selectedDate);
      setSlots(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    setSelectedTime("");
    fetchSlots(selectedDate);
  };

  const handleBooking = async () => {
    if (!selectedDoctor || !date || !selectedTime) {
      alert("Please select doctor, date and time");
      return;
    }

    try {
      await bookAppointment({
        doctorId: selectedDoctor,
        date,
        time: selectedTime
      });

      setDate("");
      setSelectedTime("");
      setSlots([]);
      fetchAppointments();
      alert("Appointment booked successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  const handleCancel = async (id) => {
    try {
      await cancelAppointment(id);
      fetchAppointments();
    } catch (err) {
      alert("Cancel failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h2>Book Appointment</h2>

      {/* Doctor Dropdown */}
      <select
        value={selectedDoctor}
        onChange={(e) => setSelectedDoctor(e.target.value)}
      >
        <option value="">Select Doctor</option>
        {doctors.map((doc) => (
          <option key={doc._id} value={doc._id}>
            {doc.name}
          </option>
        ))}
      </select>

      {/* Date Picker */}
      <input
        type="date"
        value={date}
        onChange={handleDateChange}
      />

      {/* Slots */}
      <div>
        {slots.map((slot) => (
          <button
            key={slot}
            onClick={() => setSelectedTime(slot)}
            style={{
              margin: "5px",
              backgroundColor:
                selectedTime === slot ? "green" : "lightgray"
            }}
          >
            {slot}
          </button>
        ))}
      </div>

      <button onClick={handleBooking}>Book Appointment</button>

      <h3>My Appointments</h3>

      <ul>
        {appointments.map((a) => (
          <li key={a._id}>
            {a.date} at {a.time} with {a.doctorId?.name} - {a.status}

            {a.status === "approved" && (
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => navigate(`/chat/${a._id}`)}
              >
                Chat with Doctor
              </button>
            )}

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => handleCancel(a._id)}
            >
              Cancel
            </button>
          </li>
        ))}
      </ul>


      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;



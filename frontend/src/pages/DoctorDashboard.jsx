import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDoctorAppointments,markAppointmentCompleted } from "../services/api";


function DoctorDashboard() {
    const [appointments, setAppointments] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAppointments();
    },[]);

    const fetchAppointments = async () => {
        try {
            const res = await getDoctorAppointments();
            setAppointments(res.data);
        } catch(err) {
            console.log(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const handleComplete = async (id) => {
        try {
            await markAppointmentCompleted(id);
            fetchAppointments();
        } catch(err) {
            alert("failed to update status");
        }
    }

    return(
        <div>
            <h2>Doctor Dashboard</h2>

            <h3>My Appointments</h3>

            <ul>
                {appointments.length === 0 ? (
                    <p>No appointments yet</p>
                ) : (
                    appointments.map((a) => (
                        <li key={a._id}>
                            patient : {a.patientId?.name} <br />
                            Email : {a.patientId?.email} <br />
                            Date : {a.date} <br />
                            Time : {a.time}
                            Status : {a.status}
                            <button onClick={() => navigate(`/chat/${a._id}`)}>Reply to Patient</button>
                            {a.status ==="Pending" && (
                                <button onClick={() => handleComplete(a._id)}>Mark As Completed</button>
                            )}
                        </li>
                    ))
                )}
            </ul>

            <button onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default DoctorDashboard;
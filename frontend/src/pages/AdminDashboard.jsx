import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllUsers, getAllAppointments } from "../services/api";


function AdminDashboard() {
    const [users,setUsers] = useState([]);
    const [appointments,setAppointments] = useState([]);
    const navigate = useNavigate();

    useEffect(()=> {
        fetchUser();
        fetchAppointments();
    },[]);

    const fetchUser = async () => {
        try{
        const users = await getAllUsers();
        setUsers(users.data);
        } catch(err) {
            console.log(err);
        }
    };

    const fetchAppointments = async () => {
        try {
            const res = await getAllAppointments();
            setAppointments(res.data);
        } catch(err) {
            console.log(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    }

    return(
        <div>
            <h2>Admin Dashboard</h2>

            <h3>All Users</h3>
            <ul>
                {users.map((u) => (
                    <li key={u._id}>
                        Name : {u.name} <br />
                        Email: {u.email} <br />
                        Role : {u.role}
                        <hr />
                    </li>
                ))}
            </ul>

            <h3>All Appointments</h3>
            <ul>
                {appointments.map((a) => (
                    <li  key={a._id}>
                        Patient : {a.PatientId?.name} <br />
                        Doctor : {a.doctorId?.name} <br />
                        Date : {a.date} <br />
                        Time : {a.time} <br />
                        Status: {a.status} <br />
                        <hr />
                    </li>

                ))}
            </ul>

            <button onClick={handleLogout} >Logout</button>
        </div>
    )
}

export default AdminDashboard;
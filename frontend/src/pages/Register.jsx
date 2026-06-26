import { useState } from "react";
import api from "../services/api";
import {useNavigate} from "react-router-dom";


function Register() {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [passward,setPassward] = useState("");
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        try {
        e.preventDefault();
        await api.post("/auth/register", {
            name,
            email,
            passward
        });
        alert("registered sucessfully");
        navigate("/login");
        } catch(err) {
            alert(err.response?.data?.message || "Error");
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input 
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input 
                    placeholder="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input 
                    placeholder="Passward"
                    value={passward}
                    onChange={(e) => setPassward(e.target.value)}
                />    
                <button type="submit">Register</button>
            </form>
        </div>
    )
}

export default Register;
import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email,setEmail] = useState("");
    const [passward,setPassward] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        try {
        e.preventDefault();
        const res = await api.post("/auth/login", {
            email,
            passward
        });
        
        localStorage.setItem("token",res.data.token);
        localStorage.setItem("User",JSON.stringify(res.data.user));
        
        const user = res.daya.user;

        if(user.role==="doctor") {
            navigate("/doctor");
        }
        else if(user.role ==="admin") {
            navigate("/admin");
        }
        else {
            navigate("/dashboard");
        }
        } catch(err) {
            alert(err.response?.data?.message || "Error");
        }    
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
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
                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Login;
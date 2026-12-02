import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";


function Login({setUser}) {
    
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        email:'',
        password:''
    });
    const navigate = useNavigate();

    const handlesubmit = async (e) => {

        e.preventDefault();
        try {
        const res = await axios.post(`${API_URL}/api/auth/login`, form, { withCredentials: true });
        setUser(res.data.user);
        navigate("/");

        }catch (err) {
            setError("invalide email or password");
        }};

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200">
       <form onSubmit={handlesubmit} className="flex flex-col gap-6 border rounded-xl p-4 shadow-lg bg-white">
        <h2 className="font-bold">Login</h2>
        {error && <h2 className="text-red-500 font-bold">{error}</h2>}
        <input type="email"  className="py-2 px-3 border rounded-xl" placeholder="enter email ...." value={form.email} onChange={(e) => {
            setForm({...form, email:e.target.value})
        }}/>
        <input type="password" value={form.password} className="border rounded-xl py-2 px-3" placeholder="enter password ..." onChange={(e) => {
            setForm({...form, password:e.target.value})
        }} />
        <button type="submit" className="py-2 px-3 bg-blue-300 cursor-pointer">login</button>
       </form>
    </div>
  )
}

export default Login

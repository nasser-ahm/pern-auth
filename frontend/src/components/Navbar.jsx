import axios from "axios"
import { Link } from "react-router-dom"
import { API_URL } from "../api";
function Navbar({user, setUser}) {

    const logout = async () => {
        await axios.post(`${API_URL}/api/auth/logout`);
        setUser(null)
    };

  return (
        
    <nav className="bg-blue-800 p-2 ">
        <div className="mx-auto max-w-6xl flex justify-between items-center"> 
    <h1 className="text-white font-bold text-2xl"><Link to='/'>Pern Auth</Link></h1>
        <div className="flex gap-4">
            {user ? (
                <Link to="/logout" className="bg-red-400 text-white cursor-pointer py-2 px-3" onClick={logout}>Logout</Link>
            ) : (
                <div className="flex gap-4">
                <Link to="/login" className="py-2 px-3 bg-blue-400 font-bold">Login</Link>
                <Link to="/register" className="py-2 px-3 bg-gray-200 font-bold">Register</Link>
                </div>
            )}
        </div>
        </div>
    </nav>
        
   
  )
}

export default Navbar

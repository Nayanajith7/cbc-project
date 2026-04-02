import toast from "react-hot-toast";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  function login() {

    console.log(email, password);
    axios.post(import.meta.env.VITE_BACKEND_URL + "/api/users/login", {
      email: email,
      password: password
    })
      .then((response) => {
        console.log(response.data)
        localStorage.setItem("token", response.data.token);

        //const token=localStorage.getItem("token"); read for token

        toast.success("Login successful! ");
        if (response.data.role == "admin") {
          //you go admin dashboard
          navigate("/admin");
        } else {
          //you go user dashboard
          navigate("/");
        }
      })
      .catch((error) => {
        console.log("ERROR:", error.response.data)
        toast.error("Login failed: ");
      })

  }

  return (
    <div className="w-full h-screen flex items-center justify-center bg-[url(./ima.jpg)] bg-cover bg-center">

      <div className=" p-8 rounded-xl shadow-lg w-96 backdrop-blur-xl shadow-2xl rounded-2xl text-white">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Login
        </h2>

        <input
          onChange={
            (e) => {
              setEmail(e.target.value);
              console.log("email changed");
            }
          }

          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-4 rounded"
        />

        <input
          onChange={
            (e) => {
              setPassword(e.target.value);

              console.log("password changed");
            }
          }
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
        />

        <button onClick={login} className="w-full bg-green-400 text-white py-2 rounded-lg">
          Login
        </button>

        <p className="text-center mt-4">
          Don't have an account? <Link to="/register" className="text-green-400 hover:underline">Register</Link>
        </p>

      </div>

    </div>
  )
}
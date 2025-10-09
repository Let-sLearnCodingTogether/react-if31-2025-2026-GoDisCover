import Logo from "@components/basic/logo/logo";
import Input from "@components/ui/Input";
import { useState } from "react";
import http from "../../../../api/apiClient";

export default function Login() {
    const [ form, setForm ] = useState({
        email : "",
        password : "",
    })
    const [spots, setSpots] = useState([])
    const handleFormChange = (event) => {
        const { name, value } = event.target;
        setForm({
            ...form,
            [name]: value
        })
    }
    const handleLogin = async (event) => {
        event.preventDefault();
        const response = await http.post("/login", 
        form)

        console.log(response);

        if(response.status === 200){
            sessionStorage.setItem("token-bebas", 
            response.data.data.token)
            fetchSpots();
        }
    }
    const fetchSpots = async () => {
        const response = await http.get("/spot");
        console.log(response);
    }
    return <div className="grid min-h-screen grid-cols-1 md:grid-cols-2 ">
        <div className="hidden bg-image p-5 md:block">
            <div className="flex flex-col h-screen justify-between">
                <div className="flex items-center space-x-3">
                    <Logo />
                    <div className="font-semibold text-2xl text-white tracking-tight">
                        DOKSLI KTP OHIMM
                    </div>
                </div>
                <div className="font-semibold text-center text-white">
                    &copy; @2025 OHIM : class if31 Project
                </div>
            </div>
        </div>
        <div className="flex items-center justify-center ">
            <div>
                <form className="w-full space-y-3" onSubmit={handleLogin}   >
                    {JSON.stringify(form)}
                    {JSON.stringify(spots)}
                    <div>
                        <p>Login to your Account</p>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="Email">Email</label>
                        <Input onChange={handleFormChange} type="email" placeholder="Email" name="email" value={form.email}/>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="Password">Password</label>
                        <Input onChange={handleFormChange} type="password" placeholder="Password" name="password" value={form.password}/>
                    </div>
                    <button type="submit" className="bg-blue-500 text-white p-3 rounded">Login</button>
                </form>
            </div>
        </div>
    </div>


}
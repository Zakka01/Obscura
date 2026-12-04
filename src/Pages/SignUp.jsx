import image from "@/assets/sign.jpg"
import { useNavigate } from "react-router"

import { useState } from "react";

function Field({ label, name, type = "text", placeholder, value, onChange }) {
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={name} className="text-sm font-helvetica tracking-tight text-slate-900">
                {label}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required
                className="h-9 w-full border border-slate-300 px-2 tracking-tight text-xs placeholder:text-neutral-400 focus:border-[#e25706] focus:outline-none"
            />
        </div>
    );
}

function Form() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        username: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(form);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto flex w-full max-w-[80%] flex-col gap-6 p-8 font-mono"
        >
            <div className="grid grid-cols-2 gap-4">
                <Field label="First Name" name="firstName" placeholder="John" value={form.firstName} onChange={handleChange} />
                <Field label="Last Name" name="lastName" placeholder="Doe" value={form.lastName} onChange={handleChange} />
            </div>

            <Field label="Email Address" name="email" type="email" placeholder="john@gmail.com" value={form.email} onChange={handleChange} />
            <Field label="Username" name="username" placeholder="johndoe" value={form.username} onChange={handleChange} />
            <Field label="Password" name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} />

            <div className="flex flex-col gap-4 items-center">
                <button
                    type="submit"
                    className="h-10 w-full cursor-pointer bg-neutral-900 text-sm mt-5 font-bold tracking-wider text-white transition hover:bg-neutral-800"
                    >
                    SIGN UP
                </button>

            
                <p className="text-[14px] font-helvetica text-neutral-700 tracking-tight">By joining, you agree to the <span className="underline text-neutral-600">Terms</span> and <span className="underline text-neutral-600">Privacy Policy</span></p>
            </div>
        </form>
    );
}


const signup = () => {

    const navigate = useNavigate()

    return (
        <>
            <section className="h-screen w-full flex flex-row bg-(--bg) overflow-hidden">
                <div className="w-[45%] overflow-hidden rounded-none duration-500 bg-neutral-400">
                    <img draggable="false" src={image} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="w-[55%] overflow-hidden rounded-lg flex flex-col items-center py-20">
                    <div className="flex flex-col items-center gap-5">
                        <h1 className="text-neutral-900 font-helvetica text-5xl font-bold tracking-tighter">
                            Join Obscura
                        </h1>
                        <p className="text-sm">Already have an account? <span onClick={() => navigate("/Login")} className="text-neutral-600 underline cursor-pointer">Login</span></p>
                    </div> 
                    <Form/>
                </div>
            </section>
        </>
    )
}

export default signup
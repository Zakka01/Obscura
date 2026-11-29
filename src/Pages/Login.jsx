import React, { useEffect, useRef, useState } from "react";
import un from "../assets/unsplash.png";
import plus from "../assets/plus-sign-stroke-rounded.svg"
import { useNavigate } from "react-router";
import { Eye } from "lucide-react";

const Login = () => {

    const navigate = useNavigate()
    const [userEmail, setUserEmail] = useState("")
    const [userPassword, setUserPassword] = useState("")
    const [message, setMessage] = useState("")

    const emailRef = useRef()
    const passwordRef = useRef()

    const setFormValues = (emailValue, passwordValue) => {
        setUserEmail(emailValue)
        setUserPassword(passwordValue)
    }


    const PASSWORD_RULES = [
        { id: "length", label: "At least 8 characters", test: (pw) => pw.length >= 8 },
        { id: "upper", label: "At least One uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
        { id: "lower", label: "At least One lowercase letter", test: (pw) => /[a-z]/.test(pw) },
        { id: "number", label: "At least One number", test: (pw) => /\d/.test(pw) },
        { id: "special", label: "At least One special character", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!userPassword){
            setMessage("")
            return
        }

        const failedTest = PASSWORD_RULES.find((rule) => !rule.test(userPassword))

        if (failedTest) {
            setMessage(`Use 8+ characters with A–Z, a–z, 0–9, and a symbol (!@#$%^&*).`) 
            return;
        }
        console.log("Submitting:", userPassword);
    }


   
    return (
        <section className="fixed inset-0 w-full h-full flex justify-center items-center bg-black/60 font-mono">

            <div 
                onClick={() => navigate(-1)}
                className="fixed top-9 right-1/4 z-50 bg-white h-8 w-8 rounded-none flex items-center justify-center cursor-pointer shadow-md border border-transparent hover:border-neutral-600 duration-200">
                <img src={plus} className="rotate-45 h-6 w-6 object-contain"/>
            </div>


            <div className=" px-6 py-14 rounded-none z-100 fixed bg-neutral-100 border border-neutral-300/80 w-[60%] lg:w-[40%] h-[90%] items-center justify-center flex flex-col gap-5 overflow-auto">
            {/* elements */}
            <div className="w-full flex flex-col gap-8 items-center justify-center">
                <img className="h-7 w-7 cursor-pointer" src={un} alt="" />
                <div className="text-center">
                    <h1 className="text-orange-600 tracking-tight font-benton font-bold text-6xl">
                        Welcome back!
                    </h1>
                    <p className="text-[13px] tracking-tight">
                        Please enter your informations to login
                    </p>
                </div>

                <form className="space-y-6 w-[85%]" method="POST" onSubmit={handleSubmit}>
                    <div className="">
                        <label
                            htmlFor="email"
                            className=" text-slate-900 font-medium text-[13px] tracking-tight inline-block"
                            >
                            Email Address
                        </label>
                        <input
                            ref={emailRef}
                            type="email"
                            id="email"
                            name="email"
                            placeholder="john@gmail.com"
                            required
                            className="px-4 py-2 text-[13px] text-slate-900 rounded-none w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-1 focus:outline-orange-600 duration-300"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className=" text-slate-900 font-medium text-[13px] tracking-tight inline-block"
                            >
                            Password
                        </label>
                        <input
                            ref={passwordRef}
                            type="password"
                            id="password"
                            name="password"
                            placeholder="••••••••"
                            minLength="8"
                            required
                            className="px-4 py-2 text-[13px] text-slate-900 rounded-none w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-1 focus:outline-orange-600 duration-300"
                        />
                        {message && (<small className="text-[12px] text-red-700 tracking-tight">{message}</small>)}

                    </div>

                    <div className="flex items-start flex-wrap gap-2">
                        <label className="flex items-center group has-[input:checked]:text-slate-100 ml-1">
                        <input
                            id="remember"
                            name="remember"
                            type="checkbox"
                            // required
                            className="sr-only"
                        />
                        {/* Custom box */}
                        <span
                            className="flex h-4 w-4 shrink-0 items-center justify-center outline-1 outline-slate-300 dark:outline-neutral-600
                                        group-has-[input:checked]:bg-orange-600
                                        group-has-[input:checked]:outline-orange-600
                                        group-focus-within:outline-2
                                        group-focus-within:outline-orange-600"
                            aria-hidden="true"
                        >
                            {/* Checkmark */}
                            <svg
                            className="size-3 text-white opacity-0 group-has-[input:checked]:opacity-100"
                            viewBox="0 0 12 10"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            >
                            <path d="M1 5l3 3 7-7" />
                            </svg>
                        </span>

                        <span className="ml-2 text-[14px] text-neutral-900 tracking-tight">
                            Remember me
                        </span>
                        </label>

                        <a
                        href="#"
                        className="ml-auto text-[14px] tracking-tight font-medium text-orange-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded"
                        >
                        Forgot password?
                        </a>
                    </div>

                    <button
                        onClick={() => setFormValues(emailRef.current?.value, passwordRef.current?.value)}
                        type="submit"
                        className="w-full py-2 px-3.5 text-sm uppercase font-semibold cursor-pointer tracking-wide text-white border bg-orange-600 hover:bg-orange-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 duration-200"
                    >
                        Sign in
                    </button>

                </form>
                <div className="text-neutral-900 text-[14px] tracking-tight text-center">
                    Don't have an account?
                    <button
                        onClick={() => navigate("/Signup")}
                        className="text-orange-700 cursor-pointer hover:underline ml-1 font-medium dark:text-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded">
                        Sign up
                    </button>
                </div>
            </div>
            </div>

        </section>
)};

export default Login;

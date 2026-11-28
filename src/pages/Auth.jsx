import { faEye, faEyeSlash, faUser } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { googleLoginAPI, loginAPI, registerAPI } from "../services/allAPI";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { routerContext } from "../context/RouterGuardContext";


function Auth({ register }) {

    const {setAuthorizedUser,setRole}=useContext(routerContext)
    const [togglePasswordtype, setTogglePasswordType] = useState(false);
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            username: "demo",
            email: "",
            password: "",
        },
        validationSchema: Yup.object({
            username: Yup.string().min(3, "Must be atleast 3 characters").required("required"),
            email: Yup.string().email("invalid email").required("required"),
            password: Yup.string().required("required"),
        }),
        onSubmit: (values, { resetForm }) => {
            console.log(values);
            if (register) {
                console.log("reg");
                handleRegister(values);
            } else {
                console.log("login");
                handleLogin(values);
            }
            resetForm();
        },
    });
    const handleRegister = async (userData) => {
        const result = await registerAPI(userData);
        //console.log(result);
        if (result.status == 200) {
            toast.success("registration succesul...please login");
        } else if (result.status == 409) {
            toast.error(result.response);
        }
        navigate("/login");
    };
    const handleLogin = async (userData) => {
        const result = await loginAPI(userData);
        console.log(result);
        if (result.status == 200) {
            toast.success("login successfully");
            sessionStorage.setItem("user", JSON.stringify(result.data.user));
            sessionStorage.setItem("token", result.data.token);
            setAuthorizedUser(true)
            if (result.data.user.role == "admin") {
                setRole('admin')
                navigate("/admin-dashboard");
            } else {
                setRole('user')
                navigate("/");
            }
        } else {
            const errorMessage = result.response?.data
      toast.error(typeof errorMessage === 'string' ? errorMessage : result.message || "Login failed. Check your email and password.")
        }
    };
    const handleGoogleLogin = async (credentialResponse) => {
        console.log("inside google login");
        const { name, email, picture } = jwtDecode(credentialResponse.credential);
        console.log(name, email, picture);

        const res = await googleLoginAPI({ username: name, email, password: "googlepassword", picture });
        console.log(res);

        if (res.status == 200) {
            toast.success("login successfully");
            sessionStorage.setItem("user", JSON.stringify(res.data.user));
            sessionStorage.setItem("token", res.data.token);
            setAuthorizedUser(true)
            setTimeout(() => {
                setRole('user')
                navigate('/');
            }, 2500);
        }
    };
    return (
        <section
            id="signup"
            className="w-full min-h-screen bg-[url(/auth-bg.jpg)] bg-cover bg-center flex justify-center items-center flex-col"
        >
            <div className="w-full flex items-center justify-center flex-col p-10">
                <div className="flex justify-center items-center flex-col bg-gray-950/50 rounded-3xl text-white p-5 w-2/4">
                    <h1 className="text-4xl font-bold text-white p-4">BOOK STORE</h1>

                    <FontAwesomeIcon
                        icon={faUser}
                        style={{ borderRadius: "50%" }}
                        className="border rounded p-5 text-white text-6xl"
                    />
                    {register ? (
                        <h3 className="text-white mt-3 text-xl">Register</h3>
                    ) : (
                        <h3 className="text-white mt-3 text-xl">Login</h3>
                    )}
                    <form className="w-full" onSubmit={formik.handleSubmit}>
                        {register && (
                            <div className="mt-5 w-full">
                                <input
                                    name="username"
                                    onChange={formik.handleChange}
                                    value={formik.values.username}
                                    type="text"
                                    className="bg-white text-black placeholder-gray-700 px-2 py-2 rounded-xl w-full"
                                    placeholder="User Name"
                                />
                                <div className="text-yellow-400">{formik.errors.username}</div>
                            </div>
                        )}
                        <div className="mt-5 w-full">
                            <input
                                name="email"
                                onChange={formik.handleChange}
                                value={formik.values.email}
                                type="text"
                                className="bg-white text-black placeholder-gray-700 px-2 py-2 rounded-xl w-full"
                                placeholder="Email Id"
                            />
                            <div className="text-yellow-400">{formik.errors.email}</div>
                        </div>
                        <div className="mt-5 w-full relative">
                            <input
                                name="password"
                                onChange={formik.handleChange}
                                value={formik.values.password}
                                type={togglePasswordtype ? "text" : "password"}
                                className="bg-white text-black placeholder-gray-700 px-2 py-2 rounded-xl w-full"
                                placeholder="Password"
                            />
                            {togglePasswordtype ? (
                                <FontAwesomeIcon
                                    onClick={() => setTogglePasswordType(true)}
                                    icon={faEyeSlash}
                                    className=" absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer"
                                />
                            ) : (
                                <FontAwesomeIcon
                                    onClick={() => setTogglePasswordType(true)}
                                    icon={faEye}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 cursor-pointer"
                                />
                            )}
                            <div className="text-yellow-400">{formik.errors.password}</div>
                        </div>
                        <p className="text-yellow-500 mt-3">*Never share password with others</p>
                        {register ? (
                            <button type="submit" className="bg-green-900 text-white p-2 w-full mt-2 rounded">
                                Signup
                            </button>
                        ) : (
                            <button type="submit" className="bg-green-900 text-white p-2 w-full mt-2 rounded">
                                Login
                            </button>
                        )}
                    </form>
                    <p>
                        --------------------------------------------------or----------------------------------------------------
                    </p>
                    {!register && (
                        <div className="p-5 flex flex-column items-center">
                            {/* sign with google */}
                            <GoogleLogin
                                onSuccess={(credentialResponse) => {
                                    console.log(credentialResponse);
                                    handleGoogleLogin(credentialResponse);
                                }}
                                onError={() => {
                                    console.log("Login Failed");
                                }}
                            />
                        </div>
                    )}

                    {register ? (
                        <p className="text-white mt-2 text-center">
                            Are you already user?{" "}
                            <Link className="text-blue-700 underline" to={"/login"}>
                                Login
                            </Link>
                        </p>
                    ) : (
                        <p className="text-white mt-2 text-center">
                            Are you already user?{" "}
                            <Link className="text-blue-700 underline" to={"/signup"}>
                                Signup
                            </Link>
                        </p>
                    )}
                </div>
            </div>
            <ToastContainer position="top-center" theme="colored" autoClose={3000}></ToastContainer>
        </section>
    );
}

export default Auth;

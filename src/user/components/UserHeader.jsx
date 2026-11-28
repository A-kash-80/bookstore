import React, { useContext, useState } from "react";
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faUser } from "@fortawesome/free-solid-svg-icons";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axiosInstance from "../../api/axiosinstance";
import { routerContext } from "../../context/RouterGuardContext";


function UserHeader() {
    const [listStatus, setListStatus] = useState(false);
    const [token, setToken] = useState("");
    const [userDp, setUserDp] = useState("");
    const [userId, setUserId] = useState("");
    const {setAuthorizedUser}=useContext(routerContext)
    const [dropdown, setDropDown] = useState(false);
    const navigate=useNavigate()
    useEffect(() => {
        if (sessionStorage.getItem("user") && sessionStorage.getItem("token")) {
            const userToken = sessionStorage.getItem("token");
            const user = JSON.parse(sessionStorage.getItem("user"));
            setToken(userToken);
            setUserDp(user.picture);
            setUserId(user._id);
        }
    },[token]);

    const logout=()=>{
        sessionStorage.clear()
        setAuthorizedUser(false)
        setToken("")
        setUserDp("")
        setUserId("")
        navigate('/login')
    }

    return (
        <>
            <div className="grid grid-cols-3 p-3">
                <div className="flex items-center">
                    <img
                        src="https://png.pngtree.com/png-vector/20240515/ourmid/pngtree-open-book-logo-png-image_12467719.png"
                        alt=""
                        width={"70px"}
                    />
                    <h1 className="text-2xl font-bold ms-3 md:hidden">BookStore</h1>
                </div>
                <div className="md:flex items-center justify-center hidden">
                    <h1 className="text-3xl font-bold">BookStore</h1>
                </div>
                <div className=" md:flex justify-end items-center hidden">
                    <FontAwesomeIcon className="text-2xl" icon={faInstagram} />
                    <FontAwesomeIcon className="text-2xl" icon={faXTwitter} />
                    <FontAwesomeIcon className="text-2xl" icon={faFacebook} />
                    {!token ? (
                        <Link to={"/login"} className="ms-5 border-black rounded py-2 px-3">
                            <FontAwesomeIcon className="text-lg" icon={faUser} />
                            Login
                        </Link>
                    ) : (
                        <div>
                            {/* profile */}
                            <button onClick={() => setDropDown(!dropdown)} className="shadow-ms ms-4 rounded p-1">
                                <img
                                    width={"40px"}
                                    height={"40px"}
                                    style={{ borderRadius: "50%" }}
                                    src={
                    userDp==""?
                    "https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg" :userDp?.startsWith('https://lh3.googleusercontent.com')?userDp: `${axiosInstance.defaults.baseURL}/uploads/${userDp}`
                  }
                                    alt=""
                                />
                            </button>
                            {/* dropdown */}
                            {dropdown && (
                                <div className="absolute right-0 top-20 ring-black/40 shadow w-40 rounded p-2 bg-white ring">
                                    <Link to={"/profile/${userId}"} className="">
                                        Profile
                                    </Link>
                                    <button className="p-2 block" onClick={logout}>Logout</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            <nav className=" md:flex  items-center justify-center p-2" style={{ backgroundColor: "#0d0505" }}>
                <div className="flex justify-between items-center w-full md:hidden">
                    <button onClick={() => setListStatus(!listStatus)}>
                        <FontAwesomeIcon className="text-2xl" icon={faBars} />
                    </button>
                    {!token ? (
                        <Link to={"/login"} className="ms-5 border-black rounded py-2 px-3">
                            <FontAwesomeIcon className="text-lg" icon={faUser} />
                            Login
                        </Link>
                    ) : (
                        <div>
                            {/* profile */}
                            <button onClick={() => setDropDown(!dropdown)} className="shadow-ms ms-4 rounded p-1">
                                <img
                                    width={"40px"}
                                    height={"40px"}
                                    style={{ borderRadius: "50%" }}
                                    src={
                                        userDp ||
                                        "https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg"
                                    }
                                    alt=""
                                />
                            </button>
                            {/* dropdown */}
                            {dropdown && (
                                <div className="absolute right-0 top-20 ring-black/40 shadow w-40 rounded p-2 bg-white ring">
                                    <Link to={`/profile/${userId}`} className="">
                                        Profile
                                    </Link>
                                    <button className="p-2 block" onClick={logout}>Logout</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <div className={listStatus ? "flex flex-col" : "md:flex hidden text-white"}>
                    <Link to={"/"} className="md:mx-4 mt-2 ">
                        Home
                    </Link>
                    <Link to={"/all-books"} className="md:mx-4 mt-2 ">
                        Books
                    </Link>
                    <Link to={"/contact"} className="md:mx-4 mt-2 ">
                        Contact
                    </Link>
                </div>
            </nav>
        </>
    );
}

export default UserHeader;

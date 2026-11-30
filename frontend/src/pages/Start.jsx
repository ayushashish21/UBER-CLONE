import React from 'react'
import { Link } from "react-router-dom";

const Start = () => {
    return (
        <div className="bg-cover bg-center bg-[url(https://images.unsplash.com/photo-1557404763-69708cd8b9ce?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] h-screen pt-8 flex justify-between flex-col w-full">
            <img
                className="w-32 ml-8"
                src="/veloride-logo.svg"
                alt="VeloRide Logo"
            />

            <div className="bg-white pb-7 py-4 px-4 rounded-t-lg">
                <h2 className="text-[30px] font-bold">Get Started with VeloRide</h2>
                <Link
                    to="/login"
                    className="flex items-center justify-center w-full bg-black text-white py-3 rounded-lg mt-5"
                >
                    Continue
                </Link>
            <p className="text-xs text-slate-400 text-center mt-3">Portfolio Demo Project — Not affiliated with any commercial ride-hailing service.</p>
            </div>
        </div>
    )
}

export default Start

import React from "react";
import { useNavigate } from "react-router-dom";

const StatusUserCard = () => {
    const navigate = useNavigate();
    const handleNavigate = () => {
        navigate(`/status/{userId}`);
    }
    return(
        <div onClick={handleNavigate} className="flex items-center p-3 cursor-pointer">
            <div>
                <img className="h-7 w-7 lg:h-10 lg:w-10 rounded-full" src="https://img.goodfon.com/original/4500x2971/c/1b/ozero-gory-les-zakat-derevya.jpg" alt="" />
            </div>
            <div className="ml-2 text-white">
                <p>Zhandos zhandos</p>
            </div>
        </div>
    )
}

export default StatusUserCard
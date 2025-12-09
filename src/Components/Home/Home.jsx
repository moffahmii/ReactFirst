
import React from "react";
import avatar from "../../assets/avataaars.svg";
import style from '../Home/Home.module.css'
import StarDivider from "../StarDivider/StarDivider";

export default function Home() {
    return (
        <div className={`${style.Home} d-flex justify-content-center align-items-center text-white`}>
            <div className="text-center px-3">
                <img src={avatar} alt="avatar" className="mb-3 rounded-circle object-fit-cover" />
                <div className="pt-4 text-white">
                    <h2 className="text-uppercase mb-3 fs-1 fw-bolder">start Framework</h2>
                    <StarDivider/>
                </div>
                <div className="mt-2">Graphic Artist - Web Designer - Illustrator</div>
            </div>
        </div>
    );
}

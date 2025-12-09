import React from 'react'
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css'
export default function Navbar() {
    return <>
        <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#2C3E50' }}>
            <div className="container py-3">
                <Link className="navbar-brand text-uppercase text-white fw-bold fs-3" to={'/'}>start framework</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation"> <span className="navbar-toggler-icon" /> </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-white">
                        <li className="nav-item"> <NavLink className="nav-link text-white mx-3 fw-bold fs-5" aria-current="page" to={'/about'} >About</NavLink>
                        </li>
                        <li className="nav-item"> <NavLink className="nav-link text-white mx-3 fw-bold fs-5" to={'/Portfolio'} >Portfolio</NavLink>
                        </li>
                        <li className="nav-item"> <NavLink className="nav-link text-white mx-3 fw-bold fs-5" to={'/Contact'} >Contact</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav> </>
}
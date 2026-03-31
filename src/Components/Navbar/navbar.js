import React from "react";
import s from './navbar.module.css'
import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <div classname={s.nav}>
            <div className={s.item}>
                <NavLink to="/Profile" className={s.item}>Profile</NavLink>
            </div>
            <div className={s.item}>
                <NavLink to="/Dialogs" className={s.item}>Massages</NavLink>
            </div>
            <div className={s.item}>
                <a>News</a>
            </div>
            <div className={s.item}>
                <a>Music</a>
            </div>
            <div className={s.item}>
                <a>Settings</a>
            </div>
        </div>
    )
}

export default Navbar
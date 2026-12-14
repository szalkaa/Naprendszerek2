import {NavLink } from "react-router-dom";

export default function Kezdolap() {
return (
    <div className="hero-space">
        <div className="hero-banner">
            <h1>A naprendszer bolygói</h1>
        </div>

        <div className="hero-bottom-actions">
            <NavLink to="/torles" className="space-btn">
            Égites törlése
            </NavLink>
            <NavLink to="/uj*egitest" className="space-btn">
            Új égítest rögzitése 
            </NavLink>
        </div>
    </div>
)
}
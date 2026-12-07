
import { Link } from "react-router-dom";
import NexoraBrand from "./NexoraBrand";
import "./Navbar.css";

function Navbar() {
    return (
        <header className="nexora-navbar">
            <div className="navbar-container">
                <Link to="/dashboard" className="navbar-brand">
                    <NexoraBrand size="compact" />
                </Link>

                <div className="navbar-right">
                    <div className="navbar-status">
                        <span className="navbar-status-dot"></span>
                        Your career journey starts here
                    </div>

                    <Link to="/profile" className="navbar-profile">
                        <span className="navbar-avatar">N</span>
                        <span className="navbar-profile-label">
                            <strong>My Profile</strong>
                            <small>Manage account</small>
                        </span>
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default Navbar;

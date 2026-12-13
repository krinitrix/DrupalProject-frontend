import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const Navbar = () => {


    const [theme, setTheme] = useState("light");

    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };
    return (
        <nav className="navbar md:navbar-expand bg-1">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Employee Management System</a>
                <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" aria-hidden="true"></span>
                </button>
                <dialog className="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                    <div className="drawer-header">
                        <h5 className="drawer-title" id="navbarDrawerLabel">Menu</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                        
                        
                    </div>
                    <div className="drawer-body mb-2 md:mb-0">
                        <ul className="nav nav-pills navbar-nav me-auto">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li className="nav-item">
                                <button title="Toggle theme to dark or light" aria-label="Change Theme" onClick={toggleTheme}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-moon-fill" viewBox="0 0 16 16">
                                    <path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278" />
                                </svg></button>
                            </li>
                            <li className="nav-item">

                                <button className="nav-link" type="button" data-bs-toggle="menu" aria-expanded="false">
                                    More options
                                </button>
                                <div className="menu" aria-expanded='true'>
                                    <Link className="menu-item" to={'/addUser'}>Add User</Link>
                                    <Link className="menu-item" to={'/'}>All Users</Link>
                                    <hr className="menu-divider" />
                                    <a className="menu-item" href="#" aria-label="logout">Log Out</a>
                                </div>
                            </li>
                           
                        </ul>
                        <form className="hstack gap-2" role="search">
                            <input className="form-control" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn-solid btn-icon theme-primary" type="submit" aria-label="Search">
                                <svg aria-hidden='true' xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16">
                                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                                </svg>
                            </button>
                        </form>
                    </div>
                </dialog>
            </div>
        </nav>



    );
};

export default Navbar;
import { Award, Briefcase, ChevronsLeftRight, House, Mail, User } from 'lucide-react'
import React from 'react'

const Header = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light pb-5">
                <div className="container-fluid">
                    {/* Logo (Left side) */}
                    <a className="navbar-brand" href="#">
                        <span className='fw-bold d-block text-white'>Somanath S Kakade</span>
                        {/* <span className='role'>Frontend Developer</span> */}
                    </a>
                    {/* Mobile Toggle Button */}
                    <button
                        className="navbar-toggler bg-white"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    {/* Menu (Right side) */}
                    <div
                        className="collapse navbar-collapse justify-content-end"
                        id="navbarNav"
                    >
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <a className="nav-link active text-white" href="#">
                                   <House size={16} /> Home
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text-white" href="#">
                                   <User size={16} /> About
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text-white" href="#">
                                   <Award size={16} /> Experience
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text-white" href="#">
                                   <ChevronsLeftRight size={16} /> Skills
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text-white" href="#">
                                    <Briefcase size={20} className='pe-1' />Projects
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text-white" href="#">
                                   <Mail size={16} /> Contact
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </>
    )
}

export default Header
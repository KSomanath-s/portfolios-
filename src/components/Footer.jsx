import { Github, Heart, Linkedin, Mail } from 'lucide-react'
import React from 'react'

const Footer = () => {
    return (
        <>
            <section className='py-5'>
                <div className="row d-flex align-items-center">
                    <div className="col-lg-2">
                        <a className="navbar-brand" href="#">
                            <span className='fw-bold d-block text-white'>Somanath S Kakade</span>
                            {/* <span className='role'>Frontend Developer</span> */}
                        </a>
                    </div>
                    <div className="col-lg-8 text-center d-flex justify-content-center align-items-center">
                        <div className='d-flex align-items-center gap-5'>
                            <div className='footer_icon'>
                                <Github className='text-white' />
                            </div>
                            <div className='footer_icon'>
                                <Linkedin className='text-white' />
                            </div>
                            <div className='footer_icon'>
                                <Mail className='text-white' />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-2">
                        <p className='mb-0 text-white'>&copy;<span className='ps-2'>Somanath S Kakade</span></p>
                        <p className='mb-0 text-white'>Crafted with <Heart className='text-info' /> and code</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Footer
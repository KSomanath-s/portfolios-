import { Github, Linkedin, Mail } from 'lucide-react'
import React from 'react'

const Contact = () => {
    return (
        <>
            <section className='py-5'>
                <div>
                    <h2 className='fw-bold font_size_32 text-center text-white'>Get in Touch</h2>
                    <div className='divider_parent py-2'>
                        <span className='divider'></span>
                    </div>
                    <p className='text-center text-white font_size_20'>
                        Ready to bring your <span>ideas to life</span>? Let's create something amazing <span className='d-block'>together</span>
                    </p>
                </div>
                <div className='row py-5 d-flex align-items-center'>
                    <div className="col-lg-6 ">
                        <div className='get_in_to'>
                            <div>
                                <h3 className='fw-bold text-white'>Get in Touch</h3>
                            </div>
                            <div className='row py-2'>
                                <div className="col-lg-1">
                                    <Mail size={16} className='text-white' />
                                </div>
                                <div className="col-lg-11">
                                    <p className='mb-0 text-light'>Email</p>
                                    <p className='mb-0 text-white' >somanathkakade5@gmail.com</p>
                                </div>
                            </div>
                            {/*  */}
                            <div className='row'>
                                <div className="col-lg-1">
                                    <Linkedin size={16} className='text-white' />
                                </div>
                                <div className="col-lg-11">
                                    <p className='mb-0 text-light'>Linkedin</p>
                                    <p className='mb-0 text-white' >somanath-kakade</p>
                                </div>
                            </div>
                            <div className='row pt-2'>
                                <div className="col-lg-1">
                                    <Github size={16} className='text-white' />
                                </div>
                                <div className="col-lg-11">
                                    <p className='mb-0 text-light'>Github</p>
                                    <p className='mb-0 text-white' >somanath-kakade</p>
                                </div>
                            </div>
                            {/*  */}
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className='get_in_to'>
                            <h3 className='fw-bold text-white pb-3 text-center'>Contact Me</h3>
                            <form className='contact_form'>
                                <div className='row'>
                                    <div className="col-lg-6">
                                        <div className="mb-3">
                                            <label for="exampleInputEmail1" className="form-label text-white">Name</label>
                                            <input type="name" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="mb-3">
                                            <label for="exampleInputEmail1" className="form-label text-white">Email</label>
                                            <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <div className="mb-3">
                                            <label className="form-label text-white">Message</label>
                                            <textarea
                                                name="message"
                                                className="form-control"
                                                rows="4"
                                                placeholder="Enter your message"
                                            ></textarea>
                                        </div>
                                    </div>
                                    <div className="col-lg-12 text-center">
                                        <button className='send_message' type='submit'>Send Message</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Contact
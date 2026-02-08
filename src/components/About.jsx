import React from 'react'
import profileImage from "../../src/impassets/about_me.jpeg";

const About = () => {
    return (
        <>
            <section className='py-5'>
                <div>
                    <h2 className='fw-bold font_size_32 text-center text-white'>About Me</h2>
                    <div className='divider_parent py-2'>
                        <span className='divider'></span>
                    </div>
                    <p className='text-center text-white font_size_20'>Get to know the person behind the code</p>
                </div>
                {/* About content */}
                <div className='row py-5'>
                    <div className="col-lg-6 text-white">
                        <p className='mb-0 pb-4 font_size_18'>
                            I'm a passionate frontend developer with a love for creating beautiful, functional web experiences. My journey in web development started with curiosity and has evolved into a dedication to crafting digital solutions that make a difference.
                        </p>
                        <p className='mb-0 pb-4 font_size_18'>
                            When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or learning about the latest trends in web development. I believe in continuous learning and pushing the boundaries of what's possible on the web.
                        </p>
                        <p className='mb-0 pb-4 font_size_18'>
                            My goal is to bridge the gap between design and development, creating seamless user experiences that are both visually stunning and highly functional.
                        </p>
                        <div className='row py-2'>
                            <div className="col-lg-4">
                                <h3 className='fw-bold text-center text-white'>3+</h3>
                                <p className='mb-0 text-white text-center'>Years of Experienc</p>
                            </div>
                            <div className="col-lg-4">
                                <h3 className='fw-bold text-white text-center'>5+</h3>
                                <p className='mb-0 text-white text-center'>Projects Completed</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div>
                            <img src={profileImage} className='img-fluid profile_img' alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default About
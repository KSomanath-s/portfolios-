import { File } from 'lucide-react'
import React from 'react'

const Banner = () => {
    return (
        <>
            <section className="text-white text-center py-5">
                <div className="container">
                    <div className='py-5'>
                        <span className='welcome'>Welcome to universe</span>
                    </div>
                    <h1 className="display-4 fw-bold py-3 mb-0"><span className='d-block'>Frontend Developer</span> <span>& Creative Coder</span></h1>
                    <div className='divider_parent py-2'>
                        <span className='divider'></span>
                    </div>
                    <p className='mb-0'>I craft beautiful,interactive web application web Experiences with moden technologies</p>
                    <p className='mb-0'>Passionate about clean code, stunning designs, and seamless user experiences.</p>
                    <div className='pt-5'>
                        <a
                            href="/assets/SomanathKakade_New_Resume.pdf"
                            target='_blank'
                            className="download">
                            <File size={20} />  Download CV
                        </a>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Banner
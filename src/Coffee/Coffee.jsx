import React, { useState } from 'react'
import "./Coffee.css"
import Tumbler from "../assets/Tumbler.png"
import { motion } from "framer-motion"

import ColdCoffe from "../assets/Cold_Coffee.png"
import Colddrink from "../assets/Colddrink-.png"
import HotCoffee from "../assets/HotCoffee.png"
import Map from "../assets/Map.png"
import Key from "../assets/keyboard.jpg"
import App from "../assets/appstore.jpg"
import Google from "../assets/Google.jpg"
import Payments from "../assets/Payment.jpg"
import { FaBars, FaFacebook, FaInstagram, FaTwitter, FaPhoneAlt, FaMapMarkedAlt, FaTelegramPlane, FaGoogle } from 'react-icons/fa'

const Coffee = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* top section */}
            <div className="flex relative w-full overflow-x-hidden">

                {/* left div */}
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: false }}
                    className='h-[950px] w-1/2 text-2xl bg-[#0f0e19]'
                >
                    <div className='mt-12 ml-10'>
                        <span className='text-orange-500'>CODERS</span>
                        <span className='text-white m-2'>COFFEE.</span>

                        <div className='mt-10 text-6xl font-bold text-orange-200'>
                            BLVCK <br /> TUMBLER
                        </div>
                        <div className='flex mt-10'>
                            <div className='bg-[#211f36] h-40 w-60 absolute mt-95'></div>
                            <div className='text-amber-50 z-10 ml-10 max-w-md mt-99 text-xl leading-8'>
                                <span className='text-amber-100 font-bold'>Black Lifestyle Lovers,</span>
                                <br /> Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus ipsum rerum voluptates rem molestiae.
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* menu button */}
                <motion.button
                    initial={{ y: -100, opacity: 0 }}
                    whileTap={{ scale: 0.8 }}
                    viewport={{ once: false }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10, duration: 0.3 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="z-50 fixed top-12 right-40 text-4xl text-white rounded-md"
                >
                    <FaBars />
                </motion.button>

                {/* Sidebar Nav */}
                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: isOpen ? 0 : "100%" }}
                    viewport={{ once: false }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="fixed right-0 h-full w-38 rounded-3xl bg-yellow-500 text-white z-40 shadow-lg"
                >
                    <div className="p-6 flex flex-col gap-6">
                        <nav className="flex fixed right-10 text-6xl top-60 flex-col gap-4">
                            <a href="https://facebook.com"><FaFacebook /></a>
                            <a href="https://instagram.com"><FaInstagram /></a>
                            <a href="https://twitter.com"><FaTwitter /></a>
                        </nav>
                    </div>
                </motion.div>

                {/* tumbler img */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
                    <motion.img
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{ duration: 1.2, type: "spring", stiffness: 120 }}
                        viewport={{ once: false }}
                        src={Tumbler}
                        alt="Tumbler"
                        className="w-[300px] md:w-[400px]"
                    />
                </div>

                {/* right div */}
                <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: false }}
                    className='h-[950px] w-1/2 bg-[#202127] overflow-hidden p-10'
                >
                    <div className='text-[80px] md:text-[120px] font-bold text-[rgb(59,62,65)] leading-tight'>
                        BLVCK TUMBLER
                    </div>
                    <motion.div
                        className='h-[200px] w-[200px] mt-20 z-49'>
                        {/* <h1 className='font-extrabold text-yellow-600 text-9xl'>O</h1> */}
                        <motion.div
                            initial={{ x: 100, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            viewport={{ once: false }}

                            className='h-50 w-50  border-amber-400 border-[20px] rounded-full bg-none relative -top-50 ml-15 '></motion.div>
                    </motion.div>
                    <div className='flex mt-10'>
                        <div className='bg-[#211f36] h-40 w-60 absolute  ml-30 mb-40' ></div>
                        <div className='text-amber-50 z-20 ml-45 mt-10 max-w-md  text-xl leading-8'>
                            <span className='text-amber-100 font-bold'>Blvck Tumbler</span>
                            <br /> Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus aspernatur.
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* white div */}
            <div className='h-full w-full bg-white overflow-x-hidden overflow-y-hidden'>

                {/* heading */}
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: false }}
                    className='text-center mt-10'
                >
                    <h1 className='text-black font-bold text-3xl'>
                        Fresh and <span className='text-orange-400'>Tasty coffee</span>
                    </h1>
                    <p className='text-black mt-4'>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos reprehenderit eum ducimus,
                        <br /> distinctio cum eaque totam voluptatem ex dolorem fuga.
                    </p>
                </motion.div>

                {/* coffee cards */}
                <div className='flex flex-wrap gap-9 justify-center items-center mt-10'>

                    <div className='flex flex-wrap gap-9 justify-center items-center mt-10'>
                        <motion.div className='w-90 text-center'
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6, }}
                            viewport={{ once: false }}

                        >
                            < img src={HotCoffee} alt=""
                                className='mx-auto' />
                            <h1 className='text-orange-400 font-bold mt-2'>Black Coffee</h1>
                            <p className='text-black mt-2'>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </motion.div>
                        <motion.div className='w-90 text-center'
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6, }}
                            viewport={{ once: false }}

                        >
                            <img src={ColdCoffe} alt=""
                                className='mx-auto' />
                            <h1 className='text-orange-400 font-bold mt-2'>Cold Coffee</h1>
                            <p className='text-black mt-2'>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </motion.div>
                        <motion.div className='w-90 text-center'
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6, }}
                            viewport={{ once: false }}

                        >
                            <img src={Colddrink} alt=""
                                className='mx-auto' />
                            <h1 className='text-orange-400 font-bold mt-2'>Hot Coffee</h1>
                            <p className='text-black mt-2'>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </motion.div>
                    </div>

                </div>

                {/* form + map */}
                <motion.div
                    initial={{ y: 80, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: false }}
                    className='flex flex-col md:flex-row justify-evenly mt-20 px-5 gap-6 '
                >
                    <div className=' md:w-1/2 font-bold w-[500px] ml-20'>
                        <h1 className='text-black text-xl w-[500px]'>Buy our products from anywhere</h1>
                        <div className='flex flex-wrap gap-2 mt-5 w-[500px]'>
                            <input type="text" className='text-black border-2 p-2 rounded-sm flex-1' placeholder='Name' />
                            <input type="Email" className='text-black border-2 p-2 rounded-sm flex-1' placeholder='Email' />
                        </div>
                        <div className='flex flex-wrap gap-2 mt-5 w-[500px]'>
                            <input type="text" className='text-black border-2 p-2 rounded-sm flex-1' placeholder='Country' />
                            <input type="number" className='text-black border-2 p-2 rounded-sm flex-1' placeholder='Zipcode' />
                        </div>
                        <button className='bg-amber-600 text-white font-bold h-10 w-[500px] mt-4 rounded-sm'>Submit</button>
                    </div>

                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: false }}
                        className='w-full md:w-1/2 mt-10 md:mt-0'
                    >
                        <img src={Map} alt="Map" className='w-[500px]' />
                    </motion.div>
                </motion.div>

                {/* keyboard img */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1.2 }}
                    viewport={{ once: false }}
                    className='mt-10 relative w-full'

                >

                    <img src={Key} alt="Key" className='w-280 h-100 ml-25 mb-10 ' />

                    <div className="absolute top-1/4 right-30 p-6 rounded-lg z-20 max-w-sm">
                        <h2 className="text-black text-2xl font-bold mb-3">Download the app</h2>
                        <p className="text-gray-600 text-sm mb-4">
                            Lorem ipsum dolor sit amet <br /> consectetur adipiscing elit.
                        </p>
                        <div className="flex gap-3 justify-center">
                            <img src={App} alt="App Store" className="w-28 cursor-pointer" />
                            <img src={Google} alt="Google Play" className="w-28 cursor-pointer" />
                        </div>
                    </div>


                </motion.div>

                {/* footer */}
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: false }}
                    className='bg-amber-600 w-full flex flex-col md:flex-row justify-evenly p-10 text-white'
                >
                    <div className='w-full md:w-1/3 mb-6 md:mb-0'>
                        <h1 className='font-bold'>Coders Cafe</h1>
                        <p className='mt-5'>Lorem ipsum dolor sit amet consectetur <br />adipisicing elit. Eum ea ratione quidem libero.</p>

                        <div className='flex items-center gap-2 mt-3'>
                            <FaPhoneAlt className='text-white' />
                            <p className='text-white'>+1 (123) 456-7890</p>
                        </div>

                        <div className='flex items-center gap-2 mt-2'>
                            <FaMapMarkedAlt className='text-white' />
                            <p className='text-white'> Noida , Uttar Pradesh</p>

                        </div>
                    </div>

                    <div className='w-full md:w-1/3 mb-6 md:mb-0'>
                        <h1 className='font-bold ml-10'>Quick Links</h1>
                        <div className='flex justify-evenly mt-5'>
                            <ul>
                                <li className='mt-2'>Home</li>
                                <li className='mt-2'>About</li>
                                <li className='mt-2'>Contact</li>
                                <li className='mt-2'>Privacy Policies</li>
                            </ul>
                            <ul>
                                <li className='mt-2'>Home</li>
                                <li className='mt-2'>About</li>
                                <li className='mt-2'>Contact</li>
                                <li className='mt-2'>Privacy Policies</li>
                            </ul>
                        </div>
                    </div>

                    <div className='w-full md:w-1/3'>
                        <h1 className='font-bold ml-10'>Follow Us</h1>

                        <div className="flex gap-4 text-white text-xl ml-10 mt-3">
                            <a href="#" aria-label="Facebook">
                                <FaFacebook className="cursor-pointer hover:text-blue-500 transition-colors" />
                            </a>
                            <a href="#" aria-label="Instagram">
                                <FaInstagram className="cursor-pointer hover:text-pink-500 transition-colors" />
                            </a>
                            <a href="#" aria-label="Telegram">
                                <FaTelegramPlane className="cursor-pointer hover:text-sky-400 transition-colors" />
                            </a>
                            <a href="#" aria-label="Google">
                                <FaGoogle className="cursor-pointer hover:text-red-500 transition-colors" />
                            </a>
                        </div>

                        <div>
                            <h2 className='text-white text-2xl font-bold ml-10 mt-3'>
                                Payment Methods
                            </h2>
                            <img src={Payments} alt="Payment" 
                             className='mt-3 w-80 ml-10'
                            />
                        </div>

                    </div>
                </motion.div>

                <div className='bg-amber-600 text-white text-center p-5'>
                    <hr className="border-t-2 border-white mb-5" />
                    <p>Copyright © 2024 Company Name. All rights reserved.</p>
                </div>
            </div>
        </>
    )
}

export default Coffee

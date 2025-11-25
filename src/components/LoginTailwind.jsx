import React from "react";
import videoSrc from '../assets/vedio.mp4';
import 'primeicons/primeicons.css';
import { PrimeReactProvider, PrimeReactContext } from 'primereact/api';
import { FaStackExchange, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";



export default function LoginTailwind() {
  return (
    <div className="font-sans text-gray-900">
      {/* Navbar */}
      <nav className=" z-50 flex justify-between items-center py-4 px-4 bg-red-100 backdrop-blur-md shadow-md">
  <div className="text-2xl font-bold text-gray-900">MotifyByMaliha</div>
        <ul className="hidden md:flex space-x-6">
          <li><a href="#features" className="hover:text-blue-600">Features</a></li>
          <li><a href="#testimonials" className="hover:text-blue-600">Testimonials</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          <li>
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              Get Started
            </button>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full">
  {/* Video background */}
  <video
  className="absolute inset-0 w-full h-full object-cover"
  src={videoSrc}  
  autoPlay
  loop
  muted
  playsInline
></video>

        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6 lg:px-24">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Build Stunning Apps Effortlessly
          </h1>
          <p className="text-gray-200 text-lg lg:text-xl mb-8">
            Modern tools and components to accelerate your product development and design beautiful experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
              Get Started
            </button>
            <button className="bg-white text-gray-900 px-6 py-3 rounded hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-8 lg:px-24 bg-white">
  <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
  <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
    
    {/* Feature 1 */}
    <div className="p-6 rounded-lg hover:shadow-lg transition text-center bg-yellow-50">
      <i className="pi pi-spin pi-spinner" style={{ fontSize: '2rem', color: '#facc15' }}></i>
      <h3 className="text-xl font-semibold mb-2 mt-4">Fast Development</h3>
      <p className="text-gray-600">
        Build apps faster with reusable components and modern tools.
      </p>
    </div>

    {/* Feature 2 */}
    <div className="p-6 rounded-lg hover:shadow-lg transition text-center bg-yellow-50">
      <i className="pi pi-check-circle" style={{ fontSize: '2rem', color: '#facc15' }}></i>
      <h3 className="text-xl font-semibold mb-2 mt-4">Responsive Design</h3>
      <p className="text-gray-600">
        Your apps will look perfect on every device and screen size.
      </p>
    </div>

    {/* Feature 3 */}
    <div className="p-6 rounded-lg hover:shadow-lg transition text-center bg-yellow-50">
      <i className="pi pi-cog" style={{ fontSize: '2rem', color: '#facc15' }}></i>
      <h3 className="text-xl font-semibold mb-2 mt-4">Customizable UI</h3>
      <p className="text-gray-600">
        Easily adjust styles, themes, and layouts to fit your brand.
      </p>
    </div>

  </div>
</section>


      <section id="testimonials" className="bg-gray-50 py-20 px-8 lg:px-24">
  <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>
  
  <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
    
    {/* Testimonial 1 */}
    <div className="p-6 bg-blue-50 rounded-lg shadow text-center flex flex-col items-center gap-4">
      <i className="pi pi-user" style={{ fontSize: '2rem', color: '#3b82f6' }}></i>
      <p className="text-gray-600 mb-2 text-center">
        “This tool saved us so much development time. Highly recommend!”
      </p>
      <h4 className="font-semibold">Alice Johnson</h4>
    </div>

    {/* Testimonial 2 */}
    <div className="p-6 bg-green-50 rounded-lg shadow text-center flex flex-col items-center gap-4">
      <i className="pi pi-heart" style={{ fontSize: '2rem', color: '#10b981' }}></i>
      <p className="text-gray-600 mb-2 text-center">
        “Beautiful design and super easy to customize. Love it!”
      </p>
      <h4 className="font-semibold">Mark Smith</h4>
    </div>

    {/* Testimonial 3 */}
    <div className="p-6 bg-yellow-50 rounded-lg shadow text-center flex flex-col items-center gap-4">
      <i className="pi pi-check-circle" style={{ fontSize: '2rem', color: '#facc15' }}></i>
      <p className="text-gray-600 mb-2 text-center">
        “Our team productivity increased dramatically after switching to this.”
      </p>
      <h4 className="font-semibold">Sara Lee</h4>
    </div>

  </div>
</section>

<section id="contact" className="py-20 px-8 lg:px-24 bg-gray-50">
  <h2 className="text-3xl font-bold text-center mb-12">Contact Us</h2>

  <div className="max-w-3xl mx-auto bg-white p-10 rounded-lg shadow-lg">
    <form className="grid gap-6">
      
      {/* Name */}
      <div className="flex flex-col">
        <label htmlFor="name" className="mb-2 font-semibold text-gray-700">
          Name
        </label>
        <input
          type="text"
          id="name"
          placeholder="Your Name"
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col">
        <label htmlFor="email" className="mb-2 font-semibold text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="Your Email"
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Message */}
      <div className="flex flex-col">
        <label htmlFor="message" className="mb-2 font-semibold text-gray-700">
          Message
        </label>
        <textarea
          id="message"
          rows="5"
          placeholder="Your Message"
          className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        ></textarea>
      </div>

      {/* Submit Button */}
      <div className="text-center">
        <button
          type="submit"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          Send Message
        </button>
      </div>

    </form>
  </div>
</section>


      {/* Footer */}
      <footer className="bg-gray-800 text-white py-10 px-8 lg:px-24">
  <div className="flex flex-col md:flex-row justify-between items-center">
    <p>&copy; 2025 MotifybyMaliha. All rights reserved.</p>

    <div className="flex space-x-6 mt-4 md:mt-0 text-2xl">
      <a href="#" className="hover:text-blue-400">
        <FaTwitter />
      </a>
      <a href="https://www.linkedin.com" className="hover:text-blue-400">
        <FaLinkedin />
      </a>
      <a href="https://github.com" className="hover:text-blue-400">
        <FaGithub />
      </a>
    </div>
  </div>
</footer>


    </div>
  );
}

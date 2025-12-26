import React, { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import emailjs from 'emailjs-com';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_x123abc',     // replace with your EmailJS service ID
      'template_contactform', // ← Template ID
      e.currentTarget,        // ← form element
      'user_987zyx'           // ← Public Key  
    )
      .then(
        (result) => {
          console.log(result.text);
          alert('Message sent successfully!');
          setFormData({ name: '', email: '', message: '' });
        },
        (error) => {
          console.error(error.text);
          alert('Failed to send message, please try again.');
        }
      );
  };

  return (
    <section id="contact" className="min-h-screen bg-gray-900 text-white px-6 py-20">
      <div className="max-w-6xl mx-auto md:flex md:gap-12">
        {/* Left column: Text + Contact Info */}
        <div className="md:w-1/2 mb-12 md:mb-0">
          <h2 className="text-4xl font-bold mb-2 text-blue-400">Get In Touch</h2>
          <h3 className="text-2xl text-gray-400 mb-4">Let's Connect</h3>
          <p className="text-gray-300 mb-8">
            Have a project in mind or just want to say hello? Feel free to send me a message and I'll get back to you as soon as possible.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-gray-800/80 p-6 rounded-xl shadow-md hover:bg-gray-800/100 transition">
              <FaEnvelope className="w-6 h-6 text-blue-400" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-300">hellopylpujara@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-gray-800/80 p-6 rounded-xl shadow-md hover:bg-gray-800/100 transition">
              <FaMapMarkerAlt className="w-6 h-6 text-green-400" />
              <div>
                <h4 className="font-semibold">Location</h4>
                <p className="text-gray-300">Sunnyvale, USA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Contact Form */}
        <div className="md:w-1/2">
          <form onSubmit={handleSubmit} className="bg-gray-800/80 p-8 rounded-xl shadow-md">
            <div className="mb-4">
              <label htmlFor="name" className="block mb-2 font-semibold">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block mb-2 font-semibold">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="message" className="block mb-2 font-semibold">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md transition active:scale-95"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import { useState } from 'react';

export default function Footer() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // EmailJS Configuration - REPLACE THESE WITH YOUR ACTUAL VALUES
    const SERVICE_ID = 'service_1a2gpsg';  // Replace with your service ID
    const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Replace with your template ID
    const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';   // Replace with your public key

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id: PUBLIC_KEY,
          template_params: {
            from_name: `${formData.firstName} ${formData.lastName}`,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
          }
        })
      });

      if (response.ok) {
        alert('Message sent successfully! I will get back to you soon.');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to send message. Please try again or email me directly at siddharth.suthar053@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/janhvi_bhivgade_resume.pdf';
    link.download = 'janhvi_bhivgade_resume.pdf';    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <footer className="w-full overflow-hidden">
      {/* Download Resume Section */}
      <section className="w-full py-16 md:py-20 px-4 bg-orange-500 text-white text-center">
        <h2 
          className="text-3xl md:text-4xl font-bold mb-8"
          style={{ fontFamily: "'Courier New', monospace", letterSpacing: '0.1em' }}
        >
          Download Resume
        </h2>
        <button
          onClick={handleDownload}
          className="bg-white text-orange-500 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg text-sm md:text-base"
          style={{ fontFamily: "'Courier New', monospace" }}
        >
          DOWNLOAD
        </button>
      </section>

      {/* Contact Section */}
      <section className="w-full py-12 md:py-20 px-4 md:px-8 lg:px-20 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Image */}
          <div className="hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Contact"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Right side - Contact Form */}
          <div>
            <h2 
              className="text-3xl md:text-4xl font-bold mb-8"
              style={{ fontFamily: "'Courier New', monospace", letterSpacing: '0.1em' }}
            >
              Contact
            </h2>
            <div className="space-y-6">
              <input
                type="text"
                name="firstName"
                placeholder="Your firstname"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                style={{ fontFamily: "'Courier New', monospace" }}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Your lastname"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                style={{ fontFamily: "'Courier New', monospace" }}
              />
              <input
                type="email"
                name="email"
                placeholder="Your email address"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                style={{ fontFamily: "'Courier New', monospace" }}
              />
              <input
                type="text"
                name="subject"
                placeholder="Your subject of this message"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                style={{ fontFamily: "'Courier New', monospace" }}
              />
              <textarea
                name="message"
                placeholder="Say something about me"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none text-sm"
                style={{ fontFamily: "'Courier New', monospace" }}
              />
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-colors shadow-lg text-sm disabled:bg-orange-300 disabled:cursor-not-allowed"
                style={{ fontFamily: "'Courier New', monospace" }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Copyright Footer */}
      <div className="w-full py-6 px-4 bg-gray-800 text-white text-center">
        <p 
          className="text-sm"
          style={{ fontFamily: "'Courier New', monospace" }}
        >
          © 2025 Siddharth Suthar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg("");

    try {
      const res = await axios.post(
        "http://clickandcall.spectricssolutions.com/apilist/carservice/api.php?action=addcontact",
        formData
      );

      if (res.data) {
        setResponseMsg("✅ Message sent successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" }); // reset form
      } else {
        setResponseMsg("❌ Something went wrong, try again!");
      }
    } catch (error) {
      console.error(error);
      setResponseMsg("❌ Server error, please try later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="Contact" className="bg-white min-h-screen text-gray-900 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center">
          Contact <span className="text-yellow-500">AUTOMECHANICA</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">📍 Address</h3>
              <p>Himmatnagar, Sabarkantha, Gujarat, India</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">📞 Phone</h3>
              <p>+91 1234567890</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">✉️ Email</h3>
              <p>support@automechanica.com</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">⏰ Working Hours</h3>
              <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block mb-2 text-sm font-medium">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 h-32 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Type your message..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-6 rounded-lg transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {responseMsg && (
              <p className="mt-3 text-center font-medium">{responseMsg}</p>
            )}
          </form>
        </div>
      </div>

      <h2 className="pt-20 text-center text-gray-600 text-sm mt-10">
        © 2025 Automechanica. All rights reserved. <br />
        Created By <span className="text-yellow-500">Nachiket</span>
      </h2>
    </div>
  );
};

export default Contact;

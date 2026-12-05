"use client"; 

import { useState } from "react";

const API_URL = (
  process.env.STRAPI_URL ||
  "https://strapi-wealth-bloomers.onrender.com" || "http://localhost:1337"
).replace(/\/$/, ""); 

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFeedback({ type: "", message: "" });

    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result?.error?.message ||
          result?.message ||
          "Unable to submit your enquiry."
        );
      }

      setFeedback({
        type: result.data?.emailSent === false ? "warning" : "success",
        message: result.message,
      });

      setForm(initialForm);
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-grid">

        <div className="form-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            minLength={2}
            maxLength={100}
            autoComplete="name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={form.email}
            onChange={handleChange}
            maxLength={254}
            autoComplete="email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
            maxLength={30}
            autoComplete="tel"
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject *</label>
          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="What is your enquiry about?"
            value={form.subject}
            onChange={handleChange}
            minLength={3}
            maxLength={150}
            required
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="message">Message *</label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            value={form.message}
            onChange={handleChange}
            minLength={10}
            maxLength={5000}
            rows={6}
            required
          />
        </div>

        {/* Honeypot field for basic bot filtering */}
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

      </div>

      {feedback.message && (
        <div
          className={`contact-feedback ${feedback.type}`}
          role="status"
          aria-live="polite"
        >
          {feedback.message}
        </div>
      )}

      <button
        type="submit"
        className="contact-submit-btn"
        disabled={loading}
      >
        {loading ? "Submitting..." : "Send Message"}
      </button>
    </form>
  );
}

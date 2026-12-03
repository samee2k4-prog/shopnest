
import React, { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  };

  return (
    <section className="container section contact-page">
      <div className="section-heading">
        <p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p>
        <h1>Let's <em>connect.</em></h1>
        <p>Questions, feedback or just want to say hello?</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h2>Get in touch</h2>

          <p>
            We're always happy to hear from our ShopNest customers.
          </p>

          <div><Mail /> hello@shopnest.example</div>
          <div><Phone /> +91 98765 43210</div>
          <div><MapPin /> Tamil Nadu, India</div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Your name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Subject</label>
          <input type="text" placeholder="What is this about?" required />

          <label>Your message</label>
          <textarea
            rows="5"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit" className="button button-primary">
            Send message
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your demo message has been submitted.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;

import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us | Wealth Bloomers",
  description:
    "Get in touch with Wealth Bloomers for enquiries, support and partnership opportunities.",
};

export default function ContactPage() {
  return (
    <main className="contact-page">

      <section className="contact-hero">
        <div className="contact-container">
          <span className="contact-eyebrow">
            WE ARE HERE TO HELP
          </span>

          <h1>
            Let's Start a <span>Conversation</span>
          </h1>

          <p>
            Have a question about Wealth Bloomers, our platform,
            or a potential partnership? We'd love to hear from you.
            Send us a message and our team will get back to you.
          </p>

          <div className="contact-btn">
            <a href="#contact-form" className="btn btn-primary">
              Contact Us
            </a>
          </div>
        </div>

      
      </section>

      <section className="contact-section">
        <div className="contact-container contact-layout">

          <div className="contact-information">
            <span className="contact-eyebrow">
              GET IN TOUCH
            </span>

            <h2>
              We'd Love to Hear From You
            </h2>

            <p>
              Whether you need assistance, want to learn more
              about our platform, or wish to explore a collaboration,
              feel free to contact our team.
            </p>

            <div className="contact-info-card">
              <div className="contact-info-icon">✉</div>
              <div>
                <h3>Email Us</h3>
                <a href="mailto:support@wealthbloomers.com">
                  support@wealthbloomers.com
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">◷</div>
              <div>
                <h3>Response Time</h3>
                <p>
                  Our team will respond as soon as possible.
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Send Us a Message</h2>
            <p>
              Fill out the form below and we'll be in touch.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
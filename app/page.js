"use client";
const services = [
  {
    title: "Bridal Makeup",
    text: "Elegant, long-lasting bridal looks designed around your outfit, face shape and personal style.",
    icon: "✦",
  },
  {
    title: "Party & Event Makeup",
    text: "Soft glam, HD-inspired and statement looks for parties, receptions, birthdays and special events.",
    icon: "♡",
  },
  {
    title: "Hair Styling",
    text: "Curls, buns, braids and polished event hairstyles that complete your overall look.",
    icon: "⌁",
  },
  {
    title: "Skin Prep",
    text: "Pre-makeup skin preparation focused on a smooth, fresh and comfortable base.",
    icon: "✧",
  },
];

const looks = [
  { label: "Bridal Glam", className: "look-one" },
  { label: "Soft Glam", className: "look-two" },
  { label: "Reception Look", className: "look-three" },
  { label: "Classic Bride", className: "look-four" },
  { label: "Before", className: "look-five" },
  { label: "After", className: "look-six" },
];

const packages = [
  ["Normal Engagement Makeup", "₹5,000+", "Bridal makeup • lashes • basic hair styling"],
  ["HD Engagement makeup", "₹7,000+", "Glam makeup • lashes • hairstyle"],
  ["Ultra Hd Engagement Makeup", "₹8,000+", "Soft glam / party makeup • lashes"],
  ["Ultra Pro HD Engagement Makeup((due ,shiny , celebraty look like))", "₹1,0000+", "Curls • bun • braid • event styling"],
];

const testimonials = [
  ["“Maine apni bridal makeup ke liye Rinki ko choose kiya tha aur mera experience bahut achha raha. Unhone meri choice ko perfectly samjha aur look bilkul natural aur beautiful diya. Highly recommended!”", "Shwati Mishra"],
  ["“Party makeup ke liye maine Rinki se booking ki thi. Makeup, hairstyle aur overall look sab kuch bahut achha tha. Sabne mere look ki bahut tareef ki. Thank you so much!”", "Aradhya"],
  ["“Rinki bahut professional aur friendly hain. Unhone poore time mujhe comfortable feel karwaya aur exactly waisa look diya jaisa maine socha tha. Definitely dobara booking karungi!”", "Kalpna"],
];

export default function Home() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#home">
          <span className="brand-mark">RK</span>
          <span>
            <strong>Rinki Kesharwani</strong>
            <small>MAKEUP • HAIR • SKIN</small>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-cta" href="#contact">Book Now</a>
      </header>

      <section id="home" className="hero">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="hero-copy">
          <p className="eyebrow">✦ PROFESSIONAL FREELANCE MAKEUP ARTIST</p>
          <h1>Beauty that feels <em>like you.</em></h1>
          <p className="hero-text">
            Makeup, hair & skin services brought directly to your doorstep in
            Prayagraj. Get a polished, confident look for your most special
            moments.
          </p>
          <div className="availability-note">
            <span>✦</span>
            <div>
              <strong>Book your slot without wasting time.</strong>
              <small>Some slots are available now — reserve yours early!</small>
            </div>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">Book Your Look <span>→</span></a>
            <a className="btn btn-ghost" href="#portfolio">View My Work</a>
          </div>
          <div className="trust-row">
            <div><b>300+</b><span>Happy Clients</span></div>
            <i />
            <div><b>3K+</b><span>Instagram Family</span></div>
            <i />
            <div><b>Certified</b><span>Lakmé Academy</span></div>
          </div>
        </div>

        <div className="hero-art" aria-label="Makeup artist showcase">
          <div className="portrait-card">
            <div className="portrait-placeholder">
              <span>RK</span>
              <small></small>
            </div>
            <div className="floating-card">
              <span className="mini-star">✦</span>
              <div>
                <strong>Home Service</strong>
                <small>Prayagraj & nearby</small>
              </div>
            </div>
          </div>
          <div className="round-stamp">
            <span>MAKEUP • HAIR • SKIN •</span>
          </div>
        </div>
      </section>

      <section className="marquee">
        <span>BRIDAL</span><b>✦</b><span>SOFT GLAM</span><b>✦</b>
        <span>HAIR STYLING</span><b>✦</b><span>SKIN PREP</span><b>✦</b>
        <span>HOME SERVICE</span>
      </section>

      <section id="services" className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">WHAT I OFFER</p>
            <h2>Everything you need<br /><em>for your big day.</em></h2>
          </div>
          <p className="section-intro">
            From subtle elegance to full bridal glam, every look is customized
            to make you feel beautiful and comfortable.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact">Enquire →</a>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about section">
        <div className="about-image">
          <div className="about-photo"><span>RK</span></div>
          <div className="cert-card">
            <span>✦</span>
            <div>
              <small>PROFESSIONALLY</small>
              <strong>Certified by Lakmé Academy Allahabad</strong>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <p className="eyebrow">MEET RINKI</p>
          <h2>Making you feel<br /><em>beautiful, naturally.</em></h2>
          <p>
            Hi, I&apos;m Rinki Kesharwani — a professional freelance makeup
            artist specializing in makeup, hair and skin preparation.
          </p>
          <p>
            I believe the best makeup doesn&apos;t hide you; it highlights what
            already makes you beautiful. I bring my kit and expertise to you,
            so you can get ready comfortably at home.
          </p>
          <div className="signature">Rinki <span>♡</span></div>
        </div>
      </section>

      <section id="portfolio" className="portfolio section">
        <div className="section-head centered">
          <p className="eyebrow">MY WORK</p>
          <h2>Looks made to be <em>remembered.</em></h2>
          <p className="section-intro">Explore Our Makeup Transformations.</p>
        </div>

        <div className="look-grid">
          {looks.map((look) => (
            <div className={`look-card ${look.className}`} key={look.label}>
              <div className="look-overlay">
                <span>{look.label}</span>
                <small>Rinki Kesharwani</small>
              </div>
            </div>
          ))}
        </div>
      </section>


      <section id="pricing" className="pricing section">
        <div className="section-head centered">
          <p className="eyebrow">SERVICES & PRICING</p>
          <h2>Choose your <em>perfect package.</em></h2>
          <p className="section-intro">Starting prices are shown below. Final pricing can vary by event, location and requirements.</p>
        </div>
        <div className="price-grid">
          {packages.map(([name, price, details]) => (
            <article className="price-card" key={name}>
              <p className="price-label">STARTING FROM</p>
              <h3>{name}</h3>
              <strong>{price}</strong>
              <p>{details}</p>
              <a href="#contact">Book this →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="quote">
        <div className="quote-mark">“</div>
        <blockquote>
          The goal is not to change your face — it&apos;s to make you look in
          the mirror and love what you see.
        </blockquote>
        <p>— Rinki Kesharwani</p>
      </section>


     <section className="booking-form section">
  <div className="section-head">
    <div>
      <p className="eyebrow">QUICK BOOKING</p>
      <h2>
        Check your date &<br />
        <em>request a slot.</em>
      </h2>
    </div>

    <p className="section-intro">
      Fill in your details and send the booking request directly on WhatsApp.
    </p>
  </div>

  <form
    className="booking-form-grid"
    onSubmit={(e) => {
      e.preventDefault();

      const form = e.currentTarget;
      const data = new FormData(form);

      const name = data.get("name");
      const phone = data.get("phone");
      const date = data.get("date");
      const service = data.get("service");
      const location = data.get("location");
      const details = data.get("details") || "Not provided";

      const message = `Hi Rinki 👋

I want to book a makeup slot.

👤 Name: ${name}
📞 Phone: ${phone}
📅 Date: ${date}
💄 Service: ${service}
📍 Location: ${location}
📝 Event Details: ${details}

Please let me know the slot availability. Thank you!`;

      const whatsappUrl = `https://wa.me/916307925947?text=${encodeURIComponent(
        message
      )}`;

      window.open(whatsappUrl, "_blank");
    }}
  >
    <input
      name="name"
      type="text"
      placeholder="Your name"
      required
    />

    <input
      name="phone"
      type="tel"
      placeholder="Phone number"
      required
    />

    <input
      name="date"
      type="date"
      min={new Date().toLocaleDateString("en-CA")}
      required
    />

    <select name="service" required defaultValue="">
      <option value="" disabled>
        Select service
      </option>
      <option value="Bridal Makeup">Bridal Makeup</option>
      <option value="Engagement / Reception">
        Engagement / Reception
      </option>
      <option value="Party Makeup">Party Makeup</option>
      <option value="Hair Styling">Hair Styling</option>
      <option value="Skin Prep">Skin Prep</option>
    </select>

    <input
      name="location"
      type="text"
      placeholder="Event location / area"
      required
    />

    <textarea
      name="details"
      placeholder="Event details / any special requirements"
      rows="4"
    />

    <button className="btn btn-primary" type="submit">
      Send Booking Request →
    </button>
  </form>
</section>
      <section className="testimonials section">
        <div className="section-head centered">
          <p className="eyebrow">CLIENT LOVE</p>
          <h2>Real moments, <em>happy clients.</em></h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map(([quote, name]) => (
            <article className="testimonial-card" key={quote}>
              <div className="stars">★★★★★</div>
              <p>{quote}</p>
              <strong>{name}</strong>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="booking section">
        <div className="booking-card">
          <div>
            <p className="eyebrow">READY WHEN YOU ARE</p>
            <h2>Let&apos;s create your<br /><em>perfect look.</em></h2>
            <p>
              Tell me your date, event and preferred service. I&apos;ll get back
              to you with availability and booking details.
            </p>
          </div>
          <div className="booking-actions">
            <a className="btn btn-primary" href="https://wa.me/916307925947" target="_blank" rel="noreferrer">
              WhatsApp Me <span>→</span>
            </a>
            <a className="call-link" href="tel:+916307925947">
              ☎ Call: 6307925947
            </a>
            <a className="btn btn-light" href="https://www.instagram.com/makup_by_rinki/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className="youtube-link" href="https://www.youtube.com/@Rinki_kesharwani2711" target="_blank" rel="noreferrer">
              ▶ Watch my YouTube
            </a>
          </div>
        </div>
      </section>


      <section className="location section">
        <div className="location-card">
          <div>
            <p className="eyebrow">HOME SERVICE AREA</p>
            <h2>Makeup comes<br /><em>to you.</em></h2>
            <p>Freelance makeup, hair and skin services available across Prayagraj and nearby areas. Share your location while booking for availability and travel charges.</p>
            <a className="btn btn-primary" href="https://www.google.com/maps/search/?api=1&query=Prayagraj%2C%20Uttar%20Pradesh" target="_blank" rel="noreferrer">Open Prayagraj on Maps →</a>
          </div>
          <div className="map-placeholder">
            <div className="map-pin">●</div>
            <strong>Prayagraj</strong>
            <span>Home Service Available</span>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">RK</span>
          <div><strong>Rinki Kesharwani</strong><small>MAKEUP • HAIR • SKIN</small></div>
        </div>
        <p>© {new Date().getFullYear()} Rinki Kesharwani. All rights reserved.</p>
        <p>Prayagraj • Home Service Available</p>
      </footer>
    </main>
  );
}
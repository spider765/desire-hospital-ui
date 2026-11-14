import React from "react";
import "./css/about.css";

const values = [
  { icon: "♡", title: "Compassion", text: "Care that treats every patient with dignity." },
  { icon: "✚", title: "Precision", text: "Accurate diagnosis with modern technology." },
  { icon: "★", title: "Professionalism", text: "Skilled specialists you can trust." },
];

const services = [
  "Emergency Care",
  "Maternity Services",
  "Specialized Surgery",
  "Chronic Disease Management",
];

export default function AboutUs() {
  return (
    <section className="about" id="about">
      <div className="about__bg-shape about__bg-shape--one"></div>
      <div className="about__bg-shape about__bg-shape--two"></div>

      <div className="about__container">
        {/* IMAGE SIDE */}
        <div className="about__media">
          <div className="about__frame"></div>

          <div className="about__image-wrap">
            <img
              src="/images/about.jpg"
              alt="About DÉSÍRE Specialist Hospital"
              className="about__image"
            />
          </div>

          <div className="about__badge">
            <span className="about__badge-icon">✚</span>
            <div>
              <strong>Patient First</strong>
              <small>At every step of care</small>
            </div>
          </div>
        </div>

        {/* CONTENT SIDE */}
        <div className="about__content">
          <span className="about__eyebrow">
            <i></i> Who we are
          </span>

          <h2 className="about__title">
            Care delivered with <span>compassion</span>, precision and
            professionalism
          </h2>

          <p className="about__lead">
            <strong>DÉSÍRE Specialist Hospital</strong> is a multi-specialty
            healthcare facility committed to delivering exceptional medical
            care with compassion, precision, and professionalism.
          </p>

          <p className="about__text">
            Since our founding, we have built a reputation for excellence in
            medical services, offering everything from routine check-ups to
            advanced surgical procedures. Our modern facilities are equipped
            with cutting-edge technology, enabling our healthcare professionals
            to diagnose and treat with the highest level of accuracy.
          </p>

          <p className="about__text">
            We believe that healthcare goes beyond medical treatment—it is
            about building trust, ensuring comfort, and creating a positive
            experience for every patient. Whether it’s emergency care,
            maternity services, specialized surgery, or chronic disease
            management, our approach is patient-first at every step.
          </p>

          <div className="about__chips">
            {services.map((s) => (
              <span className="about__chip" key={s}>
                <b>✓</b> {s}
              </span>
            ))}
          </div>

          <p className="about__text">
            Our commitment extends to the community we serve, providing health
            education programs, preventive screenings, and outreach initiatives
            to promote wellness and early detection of illnesses. At DÉSÍRE
            Specialist Hospital, your health and well-being are our top
            priorities.
          </p>

          <div className="about__values">
            {values.map((v) => (
              <div className="about__value" key={v.title}>
                <span className="about__value-icon">{v.icon}</span>
                <strong>{v.title}</strong>
                <small>{v.text}</small>
              </div>
            ))}
          </div>

          <a href="/Services" className="about__btn">
            View Our Services
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
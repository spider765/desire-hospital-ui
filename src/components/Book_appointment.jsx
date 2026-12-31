import React, { useEffect, useState } from "react";
import emailjs from "emailjs-com";
import API from "../services/api'";

const css = `
.dsf {
  position: relative;
  overflow: hidden;
  padding: 90px 6%;
  background: linear-gradient(180deg, #f4faf5 0%, #ffffff 100%);
  font-family: "Segoe UI", sans-serif;
  box-sizing: border-box;
}
.dsf *, .dsf *::before, .dsf *::after { box-sizing: border-box; }

.dsf__glow {
  position: absolute;
  width: 360px; height: 360px;
  border-radius: 50%;
  background: rgba(41,182,246,.12);
  filter: blur(70px);
  top: -100px; right: -90px;
  pointer-events: none;
}

.dsf__card {
  position: relative;
  z-index: 1;
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: .85fr 1.15fr;
  border-radius: 30px;
  overflow: hidden;
  background: #fff;
  border: 1px solid #e3f0e5;
  box-shadow: 0 30px 80px rgba(16,59,36,.16);
}

/* side panel */
.dsf__side {
  position: relative;
  overflow: hidden;
  padding: 48px 38px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #fff;
  background: linear-gradient(160deg, #082a19 0%, #103b24 55%, #1b5e30 100%);
}
.dsf__side::before {
  content: "";
  position: absolute;
  width: 320px; height: 320px;
  border-radius: 50%;
  border: 1px solid rgba(41,182,246,.3);
  top: -110px; right: -110px;
}
.dsf__side::after {
  content: "";
  position: absolute;
  width: 240px; height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(41,182,246,.25), transparent 70%);
  bottom: -90px; left: -70px;
}
.dsf__side > * { position: relative; z-index: 1; }

.dsf__plus {
  width: 64px; height: 64px;
  border-radius: 20px;
  background: rgba(255,255,255,.12);
  border: 1px solid rgba(255,255,255,.25);
  backdrop-filter: blur(10px);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.6rem;
  color: #66bb6a;
  margin-bottom: 28px;
}
.dsf__side h2 {
  margin: 0 0 16px;
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -1px;
  color: #fff;
}
.dsf__side h2 span { color: #29b6f6; }
.dsf__side p {
  margin: 0;
  font-size: .98rem;
  line-height: 1.8;
  color: rgba(255,255,255,.78);
}

/* form */
.dsf__form {
  padding: 44px 42px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px 18px;
}
.dsf__field { display: flex; flex-direction: column; gap: 8px; }
.dsf__field--full { grid-column: 1 / -1; }

.dsf__label {
  font-size: .8rem;
  font-weight: 700;
  letter-spacing: .3px;
  color: #103b24;
}

.dsf__input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #dcebdf;
  border-radius: 14px;
  background: #f7fbf8;
  font-family: inherit;
  font-size: .95rem;
  color: #1f2d25;
  outline: none;
  transition: border-color .25s ease, background .25s ease, box-shadow .25s ease;
}
.dsf__input::placeholder { color: #9aaca1; }
.dsf__input:hover { border-color: #b9d9bf; }
.dsf__input:focus {
  border-color: #2e7d32;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(46,125,50,.14);
}
select.dsf__input {
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  padding-right: 44px;
  background-image:
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='9' viewBox='0 0 14 9'><path d='M1 1l6 6 6-6' fill='none' stroke='%232e7d32' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></svg>");
  background-repeat: no-repeat;
  background-position: right 16px center;
}
textarea.dsf__input { min-height: 110px; resize: vertical; line-height: 1.6; }

.dsf__btn {
  grid-column: 1 / -1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 6px;
  padding: 17px 30px;
  border: none;
  border-radius: 50px;
  background: #2e7d32;
  color: #fff;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 12px 30px rgba(46,125,50,.3);
  transition: all .3s ease;
}
.dsf__btn:hover:not(:disabled) {
  background: #256428;
  transform: translateY(-3px);
  box-shadow: 0 16px 36px rgba(46,125,50,.4);
}
.dsf__btn:disabled { opacity: .75; cursor: not-allowed; }
.dsf__btn-arrow { font-size: 1.2rem; transition: transform .3s ease; }
.dsf__btn:hover:not(:disabled) .dsf__btn-arrow { transform: translateX(5px); }
.dsf__spin {
  width: 18px; height: 18px;
  border: 3px solid rgba(255,255,255,.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: dsfSpin .8s linear infinite;
}

.dsf__status {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-radius: 14px;
  font-size: .92rem;
  font-weight: 600;
  animation: dsfIn .4s ease both;
}
.dsf__status--ok { background: #e8f5e9; color: #1b5e20; border: 1px solid #b7dfba; }
.dsf__status--err { background: #fdecea; color: #a12a1f; border: 1px solid #f3b9b2; }

@keyframes dsfSpin { to { transform: rotate(360deg); } }
@keyframes dsfIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 860px) {
  .dsf { padding: 70px 5%; }
  .dsf__card { grid-template-columns: 1fr; }
  .dsf__side { padding: 36px 30px; }
  .dsf__plus { margin-bottom: 20px; }
}
@media (max-width: 560px) {
  .dsf__form { grid-template-columns: 1fr; padding: 30px 22px; }
  .dsf__card { border-radius: 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .dsf *, .dsf *::before, .dsf *::after { animation: none !important; transition: none !important; }
}
`;

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  appointment_date: "",
  appointment_time: "",
  doctor_id: "",
  notes: "",
};

export default function AppointmentForm() {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  // Today's date
  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // 1. Fetch doctors from Rails API
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(API.doctors);

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        const doctorsData = Array.isArray(data)
          ? data
          : data.doctors || data.data || [];

        setDoctors(doctorsData);

      } catch (error) {
        console.error("Error fetching doctors:", error);
        setStatus({
          type: "err",
          message: "Unable to load doctors. Please refresh the page.",
        });
      }
    };

    fetchDoctors();
  }, []);

  // 2. Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 3. Submit appointment
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setStatus(null);

    try {
      // Save appointment to Rails backend
      const backendRes = await fetch(API.appointments, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appointment: formData,
        }),
      });

      if (!backendRes.ok) {
        const errorData = await backendRes.json().catch(() => ({}));

        throw new Error(
          errorData.error || "Failed to book appointment"
        );
      }

      const backendData = await backendRes.json();

      console.log("Appointment saved:", backendData);

      // Find selected doctor
      const selectedDoctor = doctors.find(
        (doc) => doc.id.toString() === formData.doctor_id
      );

      const doctorName = selectedDoctor?.name || "Unknown";

      // Send appointment notification through EmailJS
      try {
        await emailjs.send(
          "service_j5p3tlq",
          "template_ffthkrd",
          {
            from_name: formData.name,
            reply_to: formData.email,
            phone: formData.phone,
            appointment_date: formData.appointment_date,
            appointment_time: formData.appointment_time,
            doctor: doctorName,
            notes: formData.notes,
          },
          "ed3AitMYT32tPJrHC"
        );

        setStatus({
          type: "ok",
          message: "Appointment booked successfully! Confirmation email sent.",
        });

      } catch (emailError) {
        console.error("EmailJS error:", emailError);

        setStatus({
          type: "ok",
          message: "Appointment booked successfully, but the notification email could not be sent.",
        });
      }

      // Reset form
      setFormData(emptyForm);

    } catch (error) {
      console.error("Appointment booking error:", error);

      setStatus({
        type: "err",
        message: error.message || "Something went wrong. Please try again.",
      });

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="dsf" id="book">
      <style>{css}</style>

      <div className="dsf__glow"></div>

      <div className="dsf__card">

        {/* SIDE PANEL */}
        <div className="dsf__side">
          <div className="dsf__plus">✚</div>

          <h2>
            Book an <span>Appointment</span>
          </h2>

          <p>
            Fill in your details, choose a doctor and pick a date and time
            that works for you.
          </p>
        </div>

        {/* FORM */}
        <form className="dsf__form" onSubmit={handleSubmit}>

          <div className="dsf__field">
            <label className="dsf__label" htmlFor="dsf-name">
              Full name
            </label>

            <input
              id="dsf-name"
              className="dsf__input"
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="dsf__field">
            <label className="dsf__label" htmlFor="dsf-email">
              Email
            </label>

            <input
              id="dsf-email"
              className="dsf__input"
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="dsf__field dsf__field--full">
            <label className="dsf__label" htmlFor="dsf-phone">
              Phone number
            </label>

            <input
              id="dsf-phone"
              className="dsf__input"
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="dsf__field">
            <label className="dsf__label" htmlFor="dsf-date">
              Date
            </label>

            <input
              id="dsf-date"
              className="dsf__input"
              type="date"
              name="appointment_date"
              min={localToday}
              value={formData.appointment_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="dsf__field">
            <label className="dsf__label" htmlFor="dsf-time">
              Time
            </label>

            <input
              id="dsf-time"
              className="dsf__input"
              type="time"
              name="appointment_time"
              value={formData.appointment_time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="dsf__field dsf__field--full">
            <label className="dsf__label" htmlFor="dsf-doctor">
              Doctor
            </label>

            <select
              id="dsf-doctor"
              className="dsf__input"
              name="doctor_id"
              value={formData.doctor_id}
              onChange={handleChange}
              required
            >
              <option value="">Select a Doctor</option>

              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} — {doctor.specialty}
                </option>
              ))}
            </select>
          </div>

          <div className="dsf__field dsf__field--full">
            <label className="dsf__label" htmlFor="dsf-notes">
              Additional notes
            </label>

            <textarea
              id="dsf-notes"
              className="dsf__input"
              name="notes"
              placeholder="Additional Notes"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          {status && (
            <div
              className={`dsf__status ${
                status.type === "ok"
                  ? "dsf__status--ok"
                  : "dsf__status--err"
              }`}
              role="status"
            >
              <span>
                {status.type === "ok" ? "✅" : "❌"}
              </span>

              {status.message}
            </div>
          )}

          <button
            type="submit"
            className="dsf__btn"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span className="dsf__spin"></span>
                Booking...
              </>
            ) : (
              <>
                Book Appointment
                <span className="dsf__btn-arrow">→</span>
              </>
            )}
          </button>

        </form>
      </div>
    </section>
  );
}
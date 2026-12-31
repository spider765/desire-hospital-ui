import React, { useEffect, useState, useRef } from "react";
import API from "../Services/api";

const css = `
.dsd {
  position: relative;
  overflow: hidden;
  padding: 110px 6%;
  background: linear-gradient(180deg, #ffffff 0%, #f4faf5 100%);
  font-family: "Segoe UI", sans-serif;
  box-sizing: border-box;
}
.dsd *, .dsd *::before, .dsd *::after { box-sizing: border-box; }

.dsd__glow {
  position: absolute;
  width: 380px; height: 380px;
  border-radius: 50%;
  background: rgba(102,187,106,.16);
  filter: blur(70px);
  bottom: -120px; left: -100px;
  pointer-events: none;
}

.dsd__container { position: relative; z-index: 1; max-width: 1250px; margin: 0 auto; }

/* header */
.dsd__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 30px;
  flex-wrap: wrap;
  margin-bottom: 46px;
}
.dsd__eyebrow {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 9px 18px;
  border-radius: 50px;
  background: #e8f5e9;
  color: #2e7d32;
  font-size: .78rem; font-weight: 700;
  letter-spacing: 1.4px; text-transform: uppercase;
  margin-bottom: 18px;
}
.dsd__eyebrow i {
  width: 8px; height: 8px; border-radius: 50%;
  background: #2e7d32;
  box-shadow: 0 0 0 4px rgba(46,125,50,.2);
}
.dsd__title {
  position: relative;
  margin: 0;
  padding-bottom: 20px;
  font-size: clamp(2rem, 3.8vw, 3.2rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -1.4px;
  color: #103b24;
}
.dsd__title::after {
  content: "";
  position: absolute; left: 0; bottom: 0;
  width: 80px; height: 5px; border-radius: 5px;
  background: linear-gradient(90deg, #2e7d32, #29b6f6);
}

.dsd__nav { display: flex; gap: 12px; }
.dsd__arrow {
  width: 52px; height: 52px;
  border-radius: 50%;
  border: 1px solid #cfe5d3;
  background: #fff;
  color: #2e7d32;
  font-size: 1.3rem;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all .3s ease;
  box-shadow: 0 8px 20px rgba(16,59,36,.08);
}
.dsd__arrow:hover {
  background: #2e7d32;
  color: #fff;
  border-color: #2e7d32;
  transform: translateY(-3px);
  box-shadow: 0 14px 28px rgba(46,125,50,.3);
}

/* scroller */
.dsd__scroller {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  padding: 10px 4px 34px;
  margin: 0 -4px;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.dsd__scroller::-webkit-scrollbar { display: none; }
.dsd__scroller.is-dragging { cursor: grabbing; scroll-snap-type: none; }

/* doctor card */
.dsd__card {
  position: relative;
  flex: 0 0 clamp(250px, 24vw, 310px);
  height: 440px;
  scroll-snap-align: start;
  border-radius: 26px;
  overflow: hidden;
  background: linear-gradient(135deg, #103b24, #2e7d32);
  box-shadow: 0 14px 38px rgba(16,59,36,.14);
  transition: transform .4s ease, box-shadow .4s ease;
  outline: none;
}
.dsd__card:hover, .dsd__card:focus-visible {
  transform: translateY(-8px);
  box-shadow: 0 26px 56px rgba(16,59,36,.28);
}
.dsd__card.is-active {
  box-shadow: 0 0 0 4px #2e7d32, 0 26px 56px rgba(16,59,36,.3);
}

.dsd__photo {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform .8s ease;
  pointer-events: none;
}
.dsd__card:hover .dsd__photo { transform: scale(1.07); }

.dsd__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(8,42,25,.95) 0%,
    rgba(8,42,25,.55) 38%,
    transparent 68%
  );
}

.dsd__info {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  padding: 24px 22px;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsd__tag {
  align-self: flex-start;
  padding: 6px 14px;
  border-radius: 50px;
  background: rgba(41,182,246,.2);
  border: 1px solid rgba(41,182,246,.5);
  backdrop-filter: blur(8px);
  color: #bfe9fb;
  font-size: .74rem;
  font-weight: 700;
  letter-spacing: .4px;
}
.dsd__name {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -.3px;
  color: #fff;
}
.dsd__cta {
  display: flex; align-items: center; gap: 8px;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  font-size: .84rem;
  font-weight: 700;
  color: #a5e3ae;
  transition: max-height .4s ease, opacity .4s ease;
}
.dsd__card:hover .dsd__cta,
.dsd__card:focus-visible .dsd__cta,
.dsd__card.is-active .dsd__cta { max-height: 30px; opacity: 1; }

/* detail panel */
.dsd__detail {
  position: relative;
  margin-top: 10px;
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 36px;
  align-items: center;
  padding: 36px;
  border-radius: 28px;
  background: #fff;
  border: 1px solid #d6ead9;
  box-shadow: 0 30px 70px rgba(16,59,36,.14);
  animation: dsdIn .5s ease both;
}
.dsd__detail-photo {
  height: 260px;
  border-radius: 22px;
  overflow: hidden;
  background: linear-gradient(135deg, #103b24, #2e7d32);
  box-shadow: 0 18px 40px rgba(16,59,36,.2);
}
.dsd__detail-photo img {
  display: block;
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: top center;
}
.dsd__detail-tag {
  display: inline-block;
  padding: 7px 14px;
  border-radius: 50px;
  background: #e8f5e9;
  color: #2e7d32;
  font-size: .74rem; font-weight: 700;
  letter-spacing: 1.1px; text-transform: uppercase;
  margin-bottom: 14px;
}
.dsd__detail h3 {
  margin: 0 0 14px;
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  font-weight: 800;
  letter-spacing: -.8px;
  color: #103b24;
}
.dsd__detail p {
  margin: 0;
  font-size: 1.02rem;
  line-height: 1.85;
  color: #5b6b62;
  max-width: 720px;
}
.dsd__close {
  position: absolute; top: 16px; right: 16px;
  width: 40px; height: 40px;
  border-radius: 50%;
  border: none;
  background: #e8f5e9;
  color: #2e7d32;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all .3s ease;
}
.dsd__close:hover { background: #2e7d32; color: #fff; transform: rotate(90deg); }

/* states */
.dsd__state {
  padding: 60px 20px;
  text-align: center;
  color: #5b6b62;
  font-size: 1rem;
}
.dsd__error {
  background: #fff4e5;
  border: 1px solid #ffd8a8;
  color: #8a4b08;
  border-radius: 14px;
}
.dsd__spinner {
  width: 38px; height: 38px;
  margin: 0 auto 16px;
  border: 4px solid #d6ead9;
  border-top-color: #2e7d32;
  border-radius: 50%;
  animation: dsdSpin .8s linear infinite;
}

@keyframes dsdIn {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes dsdSpin { to { transform: rotate(360deg); } }

@media (max-width: 992px) {
  .dsd { padding: 90px 6%; }
  .dsd__detail { grid-template-columns: 180px 1fr; gap: 26px; padding: 28px; }
  .dsd__detail-photo { height: 220px; }
}
@media (max-width: 576px) {
  .dsd { padding: 70px 5%; }
  .dsd__head { margin-bottom: 30px; }
  .dsd__arrow { width: 46px; height: 46px; }
  .dsd__card { flex-basis: 74%; height: 400px; border-radius: 22px; }
  .dsd__cta { max-height: 30px; opacity: 1; }
  .dsd__detail { grid-template-columns: 1fr; padding: 24px 20px; border-radius: 22px; }
  .dsd__detail-photo { height: 280px; }
}
@media (prefers-reduced-motion: reduce) {
  .dsd *, .dsd *::before, .dsd *::after { animation: none !important; transition: none !important; }
}
`;

export default function Doctors() {
const [doctors, setDoctors] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [activeDoctor, setActiveDoctor] = useState(null);

const scrollRef = useRef(null);
const isDragging = useRef(false);
const isHovering = useRef(false);
const startX = useRef(0);
const scrollLeft = useRef(0);
const dragMoved = useRef(false);

// Fetch doctors from deployed Rails API
useEffect(() => {
const fetchDoctors = async () => {
try {
setLoading(true);

    const response = await fetch(API.doctors);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const data = await response.json();
    const doctorsData = Array.isArray(data)
      ? data
      : data.doctors || data.data || [];
    setDoctors(doctorsData);
    setError(null);
  } catch (err) {
    console.error("Error fetching doctors:", err);
    setError("Failed to load doctors. Please try again.");
  } finally {
    setLoading(false);
  }
};
fetchDoctors();

}, []);

// Auto-scroll loop (pauses on hover or drag)
useEffect(() => {
if (doctors.length > 1 && activeDoctor === null) {
const interval = setInterval(() => {
const el = scrollRef.current;

    if (!el || isDragging.current || isHovering.current) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= maxScroll - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: 300, behavior: "smooth" });
    }
  }, 5000);
  return () => clearInterval(interval);
}

}, [doctors, activeDoctor]);

// Mouse drag scroll
const handleMouseDown = (e) => {
if (e.button !== 0) return;

const el = scrollRef.current;
if (!el) return;
isDragging.current = true;
dragMoved.current = false;
startX.current = e.pageX - el.offsetLeft;
scrollLeft.current = el.scrollLeft;
el.classList.add("is-dragging");

};

const stopDrag = () => {
isDragging.current = false;

if (scrollRef.current) {
  scrollRef.current.classList.remove("is-dragging");
}

};

const handleMouseMove = (e) => {
if (!isDragging.current) return;

e.preventDefault();
const el = scrollRef.current;
if (!el) return;
const x = e.pageX - el.offsetLeft;
const walk = (x - startX.current) * 1.5;
if (Math.abs(walk) > 5) {
  dragMoved.current = true;
}
el.scrollLeft = scrollLeft.current - walk;

};

const scrollByCard = (dir) => {
const el = scrollRef.current;
if (!el) return;

el.scrollBy({
  left: dir * 320,
  behavior: "smooth",
});

};

// Toggle doctor profile
const toggleDoctor = (index) => {
if (dragMoved.current) {
dragMoved.current = false;
return;
}

setActiveDoctor((prev) => prev === index ? null : index);

};

const active = activeDoctor !== null
? doctors[activeDoctor]
: null;

return (
<section className="dsd">
  <style>{css}</style>

  <div className="dsd__glow"></div>
  <div className="dsd__container">
    <div className="dsd__head">
      <div>
        <h2 className="dsd__title">
          Meet our medical staff
        </h2>
      </div>
      {doctors.length > 1 && (
        <div className="dsd__nav">
          <button
            className="dsd__arrow"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous doctors"
          >
            ←
          </button>
          <button
            className="dsd__arrow"
            onClick={() => scrollByCard(1)}
            aria-label="Next doctors"
          >
            →
          </button>
        </div>
      )}
    </div>
    {loading && (
      <div className="dsd__state">
        <div className="dsd__spinner"></div>
        Loading doctors...
      </div>
    )}
    {!loading && error && (
      <div className="dsd__state dsd__error">
        {error}
      </div>
    )}
    {!loading && !error && doctors.length === 0 && (
      <div className="dsd__state">
        No doctors available at the moment.
      </div>
    )}
    {!loading && !error && doctors.length > 0 && (
      <>
        <div
          ref={scrollRef}
          className="dsd__scroller"
          onMouseDown={handleMouseDown}
          onMouseUp={stopDrag}
          onMouseEnter={() => {
            isHovering.current = true;
          }}
          onMouseLeave={() => {
            stopDrag();
            isHovering.current = false;
          }}
          onMouseMove={handleMouseMove}
        >
          {doctors.map((doctor, index) => (
            <div
              key={doctor.id ?? index}
              role="button"
              tabIndex={0}
              className={`dsd__card ${
                activeDoctor === index ? "is-active" : ""
              }`}
              onClick={() => toggleDoctor(index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveDoctor((prev) =>
                    prev === index ? null : index
                  );
                }
              }}
            >
              <img
                className="dsd__photo"
                src={doctor.image_url || "/images/default_doctor.jpg"}
                alt={doctor.name}
                draggable="false"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/default_doctor.jpg";
                }}
              />
              <div className="dsd__shade"></div>
              <div className="dsd__info">
                {doctor.specialty && (
                  <span className="dsd__tag">
                    {doctor.specialty}
                  </span>
                )}
                <h3 className="dsd__name">
                  {doctor.name}
                </h3>
                <span className="dsd__cta">
                  {activeDoctor === index
                    ? "Hide profile"
                    : "View profile"} →
                </span>
              </div>
            </div>
          ))}
        </div>
        {active && (
          <div className="dsd__detail" key={active.id ?? activeDoctor}>
            <button
              className="dsd__close"
              onClick={() => setActiveDoctor(null)}
              aria-label="Close profile"
            >
              ✕
            </button>
            <div className="dsd__detail-photo">
              <img
                src={active.image_url || "/images/default_doctor.jpg"}
                alt={active.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/default_doctor.jpg";
                }}
              />
            </div>
            <div>
              {active.specialty && (
                <span className="dsd__detail-tag">
                  {active.specialty}
                </span>
              )}
              <h3>{active.name}</h3>
              <p>
                {active.description ||
                  "No description available for this doctor."}
              </p>
            </div>
          </div>
        )}
      </>
    )}
  </div>
</section>
);
}
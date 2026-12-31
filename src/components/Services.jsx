import React, { useEffect, useState, useRef } from "react";
import API from "../Services/api'";
const css = `
.dsv {
  position: relative;
  overflow: hidden;
  padding: 110px 6%;
  background: linear-gradient(180deg, #f4faf5 0%, #ffffff 100%);
  font-family: "Segoe UI", sans-serif;
  box-sizing: border-box;
}
.dsv *, .dsv *::before, .dsv *::after { box-sizing: border-box; }

.dsv__glow {
  position: absolute;
  width: 380px; height: 380px;
  border-radius: 50%;
  background: rgba(41,182,246,.12);
  filter: blur(70px);
  top: -120px; right: -100px;
  pointer-events: none;
}

.dsv__container { position: relative; z-index: 1; max-width: 1250px; margin: 0 auto; }

/* header */
.dsv__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 30px;
  flex-wrap: wrap;
  margin-bottom: 46px;
}
.dsv__eyebrow {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 9px 18px;
  border-radius: 50px;
  background: #e8f5e9;
  color: #2e7d32;
  font-size: .78rem; font-weight: 700;
  letter-spacing: 1.4px; text-transform: uppercase;
  margin-bottom: 18px;
}
.dsv__eyebrow i {
  width: 8px; height: 8px; border-radius: 50%;
  background: #2e7d32;
  box-shadow: 0 0 0 4px rgba(46,125,50,.2);
}
.dsv__title {
  position: relative;
  margin: 0;
  padding-bottom: 20px;
  font-size: clamp(2rem, 3.8vw, 3.2rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -1.4px;
  color: #103b24;
}
.dsv__title::after {
  content: "";
  position: absolute; left: 0; bottom: 0;
  width: 80px; height: 5px; border-radius: 5px;
  background: linear-gradient(90deg, #2e7d32, #29b6f6);
}

.dsv__nav { display: flex; gap: 12px; }
.dsv__arrow {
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
.dsv__arrow:hover {
  background: #2e7d32;
  color: #fff;
  border-color: #2e7d32;
  transform: translateY(-3px);
  box-shadow: 0 14px 28px rgba(46,125,50,.3);
}

/* scroller */
.dsv__scroller {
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
.dsv__scroller::-webkit-scrollbar { display: none; }
.dsv__scroller.is-dragging { cursor: grabbing; scroll-snap-type: none; }

/* card */
.dsv__card {
  position: relative;
  flex: 0 0 clamp(280px, 30vw, 380px);
  scroll-snap-align: start;
  padding: 32px 28px 28px;
  border-radius: 24px;
  background: #fff;
  border: 1px solid #e3f0e5;
  box-shadow: 0 12px 34px rgba(16,59,36,.07);
  display: flex;
  flex-direction: column;
  gap: 18px;
  overflow: hidden;
  transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease;
  outline: none;
}
.dsv__card::before {
  content: "";
  position: absolute; left: 0; top: 0;
  width: 100%; height: 5px;
  background: linear-gradient(90deg, #2e7d32, #29b6f6);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .4s ease;
}
.dsv__card:hover, .dsv__card:focus-visible {
  transform: translateY(-8px);
  border-color: #2e7d32;
  box-shadow: 0 24px 50px rgba(16,59,36,.16);
}
.dsv__card:hover::before, .dsv__card.is-active::before { transform: scaleX(1); }
.dsv__card.is-active {
  border-color: #2e7d32;
  background: linear-gradient(160deg, #103b24 0%, #1b5e30 100%);
  box-shadow: 0 24px 50px rgba(16,59,36,.3);
}

.dsv__icon {
  width: 72px; height: 72px;
  border-radius: 20px;
  background: #e8f5e9;
  display: flex; align-items: center; justify-content: center;
  transition: background .35s ease;
}
.dsv__icon img {
  width: 42px; height: 42px;
  object-fit: contain;
  pointer-events: none;
}
.dsv__card.is-active .dsv__icon { background: rgba(255,255,255,.95); }

.dsv__name {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 800;
  color: #103b24;
  letter-spacing: -.3px;
  transition: color .35s ease;
}
.dsv__sub {
  margin: 0;
  font-size: .95rem;
  font-weight: 600;
  color: #2e7d32;
  line-height: 1.5;
  transition: color .35s ease;
}
.dsv__desc {
  margin: 0;
  font-size: .92rem;
  line-height: 1.7;
  color: #6b7b72;
  transition: color .35s ease;
}
.dsv__more {
  margin-top: auto;
  display: inline-flex; align-items: center; gap: 10px;
  font-size: .85rem; font-weight: 700;
  color: #2e7d32;
  transition: color .35s ease;
}
.dsv__more b {
  width: 28px; height: 28px;
  border-radius: 50%;
  background: #e8f5e9;
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem;
  transition: transform .35s ease, background .35s ease;
}
.dsv__card.is-active .dsv__name { color: #fff; }
.dsv__card.is-active .dsv__sub { color: #a5e3ae; }
.dsv__card.is-active .dsv__desc { color: rgba(255,255,255,.75); }
.dsv__card.is-active .dsv__more { color: #fff; }
.dsv__card.is-active .dsv__more b { background: rgba(255,255,255,.18); transform: rotate(45deg); }

/* detail panel */
.dsv__detail {
  position: relative;
  margin-top: 10px;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  gap: 40px;
  align-items: center;
  padding: 40px;
  border-radius: 28px;
  background: #fff;
  border: 1px solid #d6ead9;
  box-shadow: 0 30px 70px rgba(16,59,36,.14);
  animation: dsvIn .5s ease both;
}
.dsv__detail-eyebrow {
  display: inline-block;
  padding: 7px 14px;
  border-radius: 50px;
  background: #e8f5e9;
  color: #2e7d32;
  font-size: .72rem; font-weight: 700;
  letter-spacing: 1.2px; text-transform: uppercase;
  margin-bottom: 16px;
}
.dsv__detail h3 {
  margin: 0 0 16px;
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  font-weight: 800;
  letter-spacing: -.8px;
  color: #103b24;
}
.dsv__detail p {
  margin: 0;
  font-size: 1.02rem;
  line-height: 1.85;
  color: #5b6b62;
}
.dsv__detail-img {
  height: 320px;
  border-radius: 20px;
  overflow: hidden;
  background: linear-gradient(135deg, #103b24, #2e7d32);
  box-shadow: 0 18px 40px rgba(16,59,36,.2);
}
.dsv__detail-img img {
  display: block;
  width: 100%; height: 100%;
  object-fit: cover;
}
.dsv__close {
  position: absolute; top: 16px; right: 16px;
  width: 40px; height: 40px;
  border-radius: 50%;
  border: none;
  background: #e8f5e9;
  color: #2e7d32;
  font-size: 1.1rem;
  cursor: pointer;
  z-index: 2;
  transition: all .3s ease;
}
.dsv__close:hover { background: #2e7d32; color: #fff; transform: rotate(90deg); }

/* states */
.dsv__state {
  padding: 60px 20px;
  text-align: center;
  color: #5b6b62;
  font-size: 1rem;
}
.dsv__error {
  background: #fff4e5;
  border: 1px solid #ffd8a8;
  color: #8a4b08;
  border-radius: 14px;
}
.dsv__spinner {
  width: 38px; height: 38px;
  margin: 0 auto 16px;
  border: 4px solid #d6ead9;
  border-top-color: #2e7d32;
  border-radius: 50%;
  animation: dsvSpin .8s linear infinite;
}

@keyframes dsvIn {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes dsvSpin { to { transform: rotate(360deg); } }

@media (max-width: 992px) {
  .dsv { padding: 90px 6%; }
  .dsv__detail { grid-template-columns: 1fr; padding: 30px; gap: 28px; }
  .dsv__detail-img { height: 260px; }
}
@media (max-width: 576px) {
  .dsv { padding: 70px 5%; }
  .dsv__head { margin-bottom: 30px; }
  .dsv__arrow { width: 46px; height: 46px; }
  .dsv__card { flex-basis: 82%; padding: 26px 22px 22px; }
  .dsv__detail { padding: 24px 20px; border-radius: 22px; }
  .dsv__detail-img { height: 210px; }
}
@media (prefers-reduced-motion: reduce) {
  .dsv *, .dsv *::before, .dsv *::after { animation: none !important; transition: none !important; }
}
`;

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeService, setActiveService] = useState(null);

  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const isHovering = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const dragMoved = useRef(false);

  useEffect(() => {
  fetch(API.services)
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch services");
      return res.json();
    })
    .then((data) => {
      setServices(data.services || []);
      setLoading(false);
    })
    .catch((err) => {
      console.error("Error fetching services:", err);
      setError("Failed to load services.");
      setLoading(false);
    });
}, []);

  // auto-scroll (pauses on hover or drag)
  useEffect(() => {
    if (services.length > 1) {
      const interval = setInterval(() => {
        const el = scrollRef.current;
        if (!el || isDragging.current || isHovering.current) return;
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= maxScroll - 4) {
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          el.scrollBy({ left: 320, behavior: "smooth" });
        }
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [services]);

  const handleMouseDown = (e) => {
    const el = scrollRef.current;
    isDragging.current = true;
    dragMoved.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeft.current = el.scrollLeft;
    el.classList.add("is-dragging");
  };

  const stopDrag = () => {
    isDragging.current = false;
    if (scrollRef.current) scrollRef.current.classList.remove("is-dragging");
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const el = scrollRef.current;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) dragMoved.current = true;
    el.scrollLeft = scrollLeft.current - walk;
  };

  const scrollByCard = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  const toggleService = (index) => {
    if (dragMoved.current) return; // ignore clicks that were really drags
    setActiveService(activeService === index ? null : index);
  };

  const active = activeService !== null ? services[activeService] : null;

  return (
    <section className="dsv" id="services">
      <style>{css}</style>
      <div className="dsv__glow"></div>

      <div className="dsv__container">
        <div className="dsv__head">
          <div>
            
            <h2 className="dsv__title">Our Services</h2>
          </div>

          {services.length > 1 && (
            <div className="dsv__nav">
              <button
                className="dsv__arrow"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous services"
              >
                ←
              </button>
              <button
                className="dsv__arrow"
                onClick={() => scrollByCard(1)}
                aria-label="Next services"
              >
                →
              </button>
            </div>
          )}
        </div>

        {loading && (
          <div className="dsv__state">
            <div className="dsv__spinner"></div>
            Loading services...
          </div>
        )}

        {!loading && error && (
          <div className="dsv__state dsv__error">{error}</div>
        )}

        {!loading && !error && services.length === 0 && (
          <div className="dsv__state">
            No services available at the moment.
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <>
            <div
              ref={scrollRef}
              className="dsv__scroller"
              onMouseDown={handleMouseDown}
              onMouseUp={stopDrag}
              onMouseLeave={() => {
                stopDrag();
                isHovering.current = false;
              }}
              onMouseEnter={() => (isHovering.current = true)}
              onMouseMove={handleMouseMove}
            >
              {services.map((service, index) => (
                <div
                  key={index}
                  role="button"
                  tabIndex={0}
                  className={`dsv__card ${activeService === index ? "is-active" : ""}`}
                  onClick={() => toggleService(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveService(activeService === index ? null : index);
                    }
                  }}
                >
                  <div className="dsv__icon">
                    <img
                      src={service.logo_url || "/images/default_service.png"}
                      alt={service.name}
                      draggable="false"
                    />
                  </div>

                  <h4 className="dsv__name">{service.name}</h4>
                  <h5 className="dsv__sub">
                    {service.title || "Professional healthcare service"}
                  </h5>
                  <p className="dsv__desc">
                    {service.text || "Quality medical care you can trust."}
                  </p>

                  <span className="dsv__more">
                    {activeService === index ? "Close details" : "View details"}
                    <b>+</b>
                  </span>
                </div>
              ))}
            </div>

            {active && (
              <div className="dsv__detail" key={activeService}>
                <button
                  className="dsv__close"
                  onClick={() => setActiveService(null)}
                  aria-label="Close details"
                >
                  ✕
                </button>

                <div>
                  <span className="dsv__detail-eyebrow">Service details</span>
                  <h3>{active.name}</h3>
                  <p>
                    {active.description ||
                      "No description available for this service."}
                  </p>
                </div>

                <div className="dsv__detail-img">
                  <img
                    src={active.image_url || "/images/default_service.png"}
                    alt={active.name}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
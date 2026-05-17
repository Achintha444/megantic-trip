import { useState, useEffect, useRef, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { TRIP_META, STATS, DAYS, MAP_CENTER, MAP_ZOOM } from "./data";

/* ── Stars ── */
function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 140 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        opacity: Math.random() * 0.6 + 0.3,
        delay: Math.random() * 5,
        dur: Math.random() * 3 + 2,
      })),
    []
  );

  return (
    <>
      <div className="starfield">
        {stars.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              background: `rgba(255,255,255,${s.opacity})`,
              boxShadow:
                s.size > 1.8
                  ? `0 0 ${s.size * 2}px rgba(200,220,255,${s.opacity * 0.4})`
                  : "none",
              "--delay": `${s.delay}s`,
              "--dur": `${s.dur}s`,
            }}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <div
            key={`ss-${i}`}
            className="shooting-star"
            style={{
              top: `${12 + Math.random() * 20}%`,
              "--delay": `${i * 8 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
      <div className="milky-way" />
    </>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <section className="hero">
      <p className="hero__tagline">{TRIP_META.subtitle}</p>
      <h1 className="hero__title">
        Notre-Dame
        <br />
        des Bois
      </h1>
      <div className="hero__divider" />
      <p className="hero__dates">{TRIP_META.dates}</p>
      <p className="hero__epigraph">{TRIP_META.epigraph}</p>
      <div className="hero__scroll">
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}

/* ── Map ── */
function TripMap() {
  const dayColors = ["#6B8FCC", "#7BAE7F", "#C4956A"];

  const allLocations = DAYS.flatMap((day) =>
    day.locations.map((loc) => ({
      ...loc,
      color: day.color,
      dayNum: day.number,
      dayTitle: day.title,
    }))
  );

  /* Route lines per day */
  const routeLines = DAYS.map((day) => ({
    color: day.color,
    positions: day.locations.map((l) => [l.lat, l.lng]),
  }));

  return (
    <section className="map-section">
      <h2 className="map-section__title">Where we went</h2>
      <p className="map-section__sub">9 stops across 3 days</p>
      <div className="map-container">
        <MapContainer
          center={MAP_CENTER}
          zoom={MAP_ZOOM}
          scrollWheelZoom={false}
          zoomControl={true}
          attributionControl={true}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />

          {routeLines.map((line, i) => (
            <Polyline
              key={i}
              positions={line.positions}
              color={line.color}
              weight={2}
              opacity={0.4}
              dashArray="6 8"
            />
          ))}

          {allLocations.map((loc, i) => (
            <CircleMarker
              key={i}
              center={[loc.lat, loc.lng]}
              radius={7}
              fillColor={loc.color}
              fillOpacity={0.85}
              color={loc.color}
              weight={2}
              opacity={0.5}
            >
              <Popup className="custom-popup">
                <div className="popup__name" style={{ color: loc.color }}>
                  {loc.name}
                </div>
                <div className="popup__note">{loc.note}</div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
      <div className="map-legend">
        {DAYS.map((day) => (
          <div key={day.number} className="map-legend__item">
            <div
              className="map-legend__dot"
              style={{
                background: day.color,
                boxShadow: `0 0 6px ${day.color}66`,
              }}
            />
            <span>
              Day {day.number} — {day.title}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Day Card ── */
function DayCard({ day }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`day-card ${visible ? "visible" : ""}`}>
      <div className="day-card__header">
        <div className="day-card__icon">{day.icon}</div>
        <div className="day-card__meta">
          <div className="day-card__weekday" style={{ color: day.color }}>
            {day.weekday}
          </div>
          <div className="day-card__date">{day.date}</div>
        </div>
        <h3 className="day-card__title" style={{ color: day.color }}>
          {day.title}
        </h3>
      </div>
      <p className="day-card__summary">{day.summary}</p>
      <div className="day-card__locations">
        {day.locations.map((loc, i) => (
          <div key={i} className="location">
            <div
              className="location__dot"
              style={{
                background: day.color,
                boxShadow: `0 0 8px ${day.color}44`,
              }}
            />
            <div className="location__info">
              <div className="location__time">{loc.time}</div>
              <div className="location__name">{loc.name}</div>
              <div className="location__note">{loc.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Stats ── */
function StatsGrid() {
  return (
    <section className="stats">
      <div className="stats__grid">
        {STATS.map((s, i) => (
          <div key={i} className="stat">
            <span className="stat__value">{s.value}</span>
            <span className="stat__unit">{s.unit}</span>
            <div className="stat__label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <>
      <div className="route-line">
        <span>MONTRÉAL</span>
        <span className="route-line__dash">────</span>
        <span>SHERBROOKE</span>
        <span className="route-line__dash">────</span>
        <span>NDB</span>
        <span className="route-line__dash">────</span>
        <span>LAC-MÉGANTIC</span>
        <span className="route-line__dash">────</span>
        <span>MONTRÉAL</span>
      </div>
      <footer className="footer">
        <div className="footer__icon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
          </svg>
        </div>
        <p className="footer__text">
          First International Dark Sky Reserve · Est. 2007
        </p>
      </footer>
    </>
  );
}

/* ── App ── */
export default function App() {
  return (
    <>
      <Starfield />
      <Hero />
      <TripMap />
      <section className="timeline">
        {DAYS.map((day) => (
          <DayCard key={day.number} day={day} />
        ))}
      </section>
      <StatsGrid />
      <Footer />
    </>
  );
}

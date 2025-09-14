// App.jsx
import React from "react";

export default function App() {
  const email = "yatlagusekharreddy@gmail.com";

  const projects = [
    {
      title: "SiriusShield Contacts App (Flutter)",
      desc:
        "Contact management with emergency contacts, dark theme, and categorized sections. Integrated with SharedPreferences and custom drawer navigation.",
      tech: "Flutter, Dart, SharedPreferences",
      link: "#"
    },
    {
      title: "QuickFix Utility Tool",
      desc:
        "A lightweight utility app for fixing quick everyday tasks — from reminders to productivity hacks, keeping things simple and effective.",
      tech: "React, CSS",
      link: "#"
    },
    {
      title: "Study Planner Dashboard",
      desc:
        "An online planner to organize daily subjects (History, Polity, Maths, Reasoning), track progress, and keep preparation consistent.",
      tech: "React, CSS, LocalStorage",
      link: "#"
    }
  ];

  const skills = [
    "Digital Marketing (SEO, Content Strategy)",
    "Flutter & Dart",
    "React (Vite), CSS",
    "Competitive exam coaching: History, Polity, Arithmetic",
    "Basic Node.js & SQLite (backend planning)",
    "AI-assisted code & tooling"
  ];

  const mainStyle = {
    minHeight: "100vh",
    width: "100vw",
    overflowX: "hidden", // prevents black space on right
    background: "linear-gradient(135deg, #4f46e5, #06b6d4, #9333ea)",
    color: "#f9fafb",
    fontFamily: "sans-serif",
    padding: "0",
    margin: "0",
  };

  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(8px)",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const cardHover = {
    transform: "scale(1.03)",
    boxShadow: "0 12px 32px rgba(0,0,0,0.35)"
  };

  const buttonStyle = {
    padding: "10px 20px",
    borderRadius: "8px",
    fontWeight: "600",
    textDecoration: "none",
    transition: "transform 0.2s ease",
  };

  const primaryButton = {
    ...buttonStyle,
    background: "linear-gradient(45deg, #06b6d4, #9333ea)",
    color: "#fff"
  };

  const secondaryButton = {
    ...buttonStyle,
    backgroundColor: "#fff",
    color: "#4f46e5"
  };

  return (
    <div style={mainStyle}>
      {/* Header */}
      <header style={{
        backgroundColor: "rgba(0,0,0,0.25)",
        boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 20
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "linear-gradient(45deg,#06b6d4,#9333ea)",
              color: "#fff",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "bold"
            }}>YS</div>
            <div>
              <h1 style={{ fontSize: "1.125rem", fontWeight: "600" }}>Yatla Guna Sekhara Reddy</h1>
              <p style={{ fontSize: "0.875rem", color: "#d1d5db" }}>BBA | Digital Marketing • vibe coding </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>
        {/* Intro + Quick Highlights */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "2rem", fontWeight: "800" }}>Hi, I’m Guna — a Digital Marketer</h2>
            <p style={{ marginTop: "16px", color: "#f3f4f6cc", lineHeight: "1.6" }}>
              I build simple, useful apps and create digital solutions. I blend tech, digital marketing, and disciplined planning to achieve long-term impact.
            </p>

            <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
              <a href={`mailto:${email}`} style={primaryButton}>Email me</a>
              <a href="#projects" style={secondaryButton}>See projects</a>
            </div>

            <div style={{ marginTop: "24px", fontSize: "0.75rem", color: "#e5e7eb" }}>
              <strong>Location:</strong> Bommuru, Rajamahendravaram, Andhra Pradesh
            </div>
          </div>

          <div style={cardStyle}>
            <h3 style={{ fontSize: "1.125rem", fontWeight: "600" }}>Quick Highlights</h3>
            <ul style={{ marginTop: "16px", lineHeight: "1.6", fontSize: "0.875rem" }}>
              <li>• BBA in Digital Marketing — Government Arts College, Rajahmundry</li>
              <li>• Focused on tech, app development & digital marketing</li>
              <li>• Tools: Flutter, React, CSS, basic Node & SQLite</li>
              <li>• Comfortable building study resources, planners and dashboards</li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" style={{ marginTop: "48px" }}>
          <h3 style={{ fontSize: "1.5rem", fontWeight: "700" }}>Projects</h3>
          <div style={{
            marginTop: "24px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
            boxSizing: "border-box"
          }}>
            {projects.map((p, i) => (
              <article
                key={i}
                style={cardStyle}
                onMouseOver={e => Object.assign(e.currentTarget.style, cardHover)}
                onMouseOut={e => Object.assign(e.currentTarget.style, cardStyle)}
              >
                <h4 style={{ fontWeight: "600" }}>{p.title}</h4>
                <p style={{ marginTop: "8px", fontSize: "0.875rem", color: "#f3f4f6cc", lineHeight: "1.5" }}>{p.desc}</p>
                <div style={{ marginTop: "12px", fontSize: "0.75rem", color: "#d1d5db" }}>{p.tech}</div>
                <div style={{ marginTop: "12px" }}>
                  <a href={p.link} style={{ color: "#fff", textDecoration: "underline" }}>View</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" style={{ marginTop: "48px" }}>
          <h3 style={{ fontSize: "1.5rem", fontWeight: "700" }}>Skills & Interests</h3>
          <div style={{ marginTop: "16px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
            {skills.map((s, i) => (
              <span key={i} style={{
                padding: "6px 12px",
                backgroundColor: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(6px)",
                borderRadius: "9999px",
                fontSize: "0.875rem"
              }}>{s}</span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" style={{
          marginTop: "48px",
          backgroundColor: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(8px)",
          padding: "24px",
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.25)"
        }}>
          <h3 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#f9fafb" }}>Contact</h3>
          <p style={{ marginTop: "12px", color: "#e5e7eb" }}>Want to collaborate on a project? Reach out:</p>
          <div style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "24px" }}>
            <div style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", borderRadius: "16px", padding: "16px" }}>
              <h4 style={{ fontSize: "0.875rem", fontWeight: "600" }}>Email</h4>
              <a href={`mailto:${email}`} style={{ display: "block", marginTop: "8px", color: "#fff" }}>{email}</a>

              <h4 style={{ marginTop: "16px", fontSize: "0.875rem", fontWeight: "600" }}>Availability</h4>
              <p style={{ marginTop: "4px", fontSize: "0.875rem", color: "#e5e7eb" }}>Evenings for collaboration. Mornings for coding & planning.</p>
            </div>

            <div style={{ backgroundColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", borderRadius: "16px", padding: "16px" }}>
              <h4 style={{ fontSize: "0.875rem", fontWeight: "600" }}>Short Bio</h4>
              <p style={{ marginTop: "8px", fontSize: "0.875rem", color: "#e5e7eb" }}>I’m building a portfolio of small apps (study tools, planners, utility apps). I enjoy learning web & mobile tech and applying AI-assisted solutions where useful.</p>
            </div>
          </div>
        </section>

        <footer style={{ marginTop: "48px", padding: "32px 0", textAlign: "center", fontSize: "0.875rem", color: "#e5e7eb" }}>
          Built by <strong>Yatla Guna Sekhara Reddy</strong> • Email: <a href={`mailto:${email}`} style={{ textDecoration: "underline", color: "#e5e7eb" }}>{email}</a>
        </footer>
      </main>
    </div>
  );
}

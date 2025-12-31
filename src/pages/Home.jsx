import React from "react";
import heroImage from "../assets/hero.png";
import { Link } from "react-router-dom";

export default function Home() {
  // Styles as JS objects
  const containerStyle = {
    minHeight: "100vh",
    fontFamily: "sans-serif",
    backgroundColor: "#F9FAFB", // gray-50
  };

  const heroSectionStyle = {
    background: "linear-gradient(to right, #2563EB, #4F46E5)", // blue-600 to indigo-600
    color: "white",
    padding: "80px 24px",
  };

  const heroContentStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const heroTextStyle = {
    flex: 1,
    textAlign: "center",
    marginBottom: "40px",
  };

  const heroTitleStyle = {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "24px",
    lineHeight: "1.2",
  };

  const heroParagraphStyle = {
    fontSize: "1.125rem",
    color: "#E5E7EB", // gray-100
    marginBottom: "24px",
  };

  const buttonStyle = {
    padding: "12px 24px",
    borderRadius: "9999px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginRight: "16px",
  };

  const getStartedButton = {
    ...buttonStyle,
    backgroundColor: "white",
    color: "#2563EB",
    border: "none",
  };

  const loginButton = {
    ...buttonStyle,
    backgroundColor: "transparent",
    border: "2px solid white",
    color: "white",
  };

  const heroImageStyle = {
    flex: 1,
    width: "100%",
    borderRadius: "24px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
    border: "4px solid white",
    transition: "transform 0.5s",
  };

  const featuresSectionStyle = {
    padding: "80px 24px",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const featuresTitleStyle = {
    fontSize: "2rem",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "48px",
    color: "#1F2937", // gray-800
  };

  const featuresGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "40px",
    textAlign: "center",
  };

  const featureCardStyle = {
    backgroundColor: "white",
    padding: "32px",
    borderRadius: "24px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    transition: "all 0.5s ease",
    cursor: "pointer",
  };

  const featureTitleStyle = {
    fontSize: "1.25rem",
    fontWeight: "600",
    marginBottom: "16px",
  };

  const featureTextStyle = {
    color: "#4B5563", // gray-600
  };

  const ctaSectionStyle = {
    background: "linear-gradient(to right, #4F46E5, #2563EB)",
    color: "white",
    padding: "80px 24px",
    textAlign: "center",
  };

  const ctaTitleStyle = {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "24px",
  };

  const ctaParagraphStyle = {
    fontSize: "1.125rem",
    color: "#E5E7EB",
    marginBottom: "24px",
  };

  const ctaButtonStyle = {
    ...buttonStyle,
    backgroundColor: "white",
    color: "#2563EB",
    border: "none",
  };

  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <section style={heroSectionStyle}>
        <div style={heroContentStyle}>
          <div style={heroTextStyle}>
            <h1 style={heroTitleStyle}>
              Learn, Teach & Grow with EduPlatform
            </h1>
            <p style={heroParagraphStyle}>
              Join thousands of students and instructors worldwide. Manage courses, track progress, and unlock new skills!
            </p>
            <div>
              <Link
                to="/register"
                style={getStartedButton}
                onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
              >
                Get Started
              </Link>
              <Link
                to="/login"
                style={loginButton}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                  e.currentTarget.style.color = "#2563EB";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                Login
              </Link>
            </div>
          </div>
          <div>
            <img
              src={heroImage}
              alt="Learning"
              style={heroImageStyle}
              onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={featuresSectionStyle}>
        <h2 style={featuresTitleStyle}>Platform Features</h2>
        <div style={featuresGridStyle}>
          <div
            style={featureCardStyle}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <h3 style={{ ...featureTitleStyle, color: "#2563EB" }}>For Students</h3>
            <p style={featureTextStyle}>
              Browse courses, track progress, and earn certifications.
            </p>
          </div>
          <div
            style={featureCardStyle}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <h3 style={{ ...featureTitleStyle, color: "#16A34A" }}>For Instructors</h3>
            <p style={featureTextStyle}>
              Create courses, upload videos, and manage your students.
            </p>
          </div>
          <div
            style={featureCardStyle}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <h3 style={{ ...featureTitleStyle, color: "#8B5CF6" }}>For Admin</h3>
            <p style={featureTextStyle}>
              Manage users, monitor platform stats, and maintain smooth operations.
            </p>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section style={ctaSectionStyle}>
        <h2 style={ctaTitleStyle}>Ready to Start Learning?</h2>
        <p style={ctaParagraphStyle}>
          Join EduPlatform today and explore thousands of courses from top instructors.
        </p>
        <Link
          to="/register"
          style={ctaButtonStyle}
          onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
          Sign Up Now
        </Link>
      </section>
    </div>
  );
}

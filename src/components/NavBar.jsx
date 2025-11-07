import React, { useState, useEffect } from "react";
import { navLinks } from "../constants";
import LoginModal from "./LoginModal";
import ProfileModal from "./ProfileModal"; 

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    const handleUserChange = () => {
      const updatedUser = localStorage.getItem("user");
      setUser(updatedUser ? JSON.parse(updatedUser) : null);
    };

    window.addEventListener("storage", handleUserChange);
    window.addEventListener("userChanged", handleUserChange);

    return () => {
      window.removeEventListener("storage", handleUserChange);
      window.removeEventListener("userChanged", handleUserChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("userChanged"));
    setUser(null);
    setShowDropdown(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
        <div className="inner">
          <a href="#hero" className="logo" style={{ fontSize: "3rem", fontWeight: "bold" }}>
            UTrip
          </a>

          <nav className="desktop">
            <ul>
              {navLinks.map(({ link, name }) => (
                <li key={name} className="group">
                  <a href={link}>
                    <span>{name}</span>
                    <span className="underline" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {!user ? (
            <a
              href="#login"
              className="contact-btn group"
              onClick={(e) => {
                e.preventDefault();
                setShowLogin(true);
              }}
            >
              <div className="inner">
                <span>Login / Signup</span>
              </div>
            </a>
          ) : (
            <div className="user-menu">
              <button
                className="user-btn"
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                👤 {user.firstName || "User"}
              </button>

              {showDropdown && (
                <div className="dropdown-menu">
                  <button onClick={() => setShowProfile(true)}>Profile</button>
                  <button onClick={handleLogout}>Disconnect</button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* ✅ Modals */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
    </>
  );
};

export default NavBar;

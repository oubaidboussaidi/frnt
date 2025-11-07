import React, { useState, useEffect } from "react";
import apiSecure from "../api/apiSecure";

const ProfileModal = ({ onClose }) => {
  const [mode, setMode] = useState("profile");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
    }
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const { data } = await apiSecure.put(
        "user/update",
        { firstName, lastName },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      localStorage.setItem("user", JSON.stringify(data));
      window.dispatchEvent(new Event("userChanged"));

      alert("✅ Profile updated successfully!");
      onClose();
    } catch (err) {
      alert("⚠️ Could not update profile");
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmNewPassword) {
      setMessage("❌ New passwords do not match");
      return;
    }

    try {
      await apiSecure.put(
        "user/change-password",
        { oldPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("✅ Password changed successfully!");
      setTimeout(() => onClose(), 1500);
    } catch (err) {
      setMessage("❌ Old password is incorrect");
    }
  };

  return (
    <>
      <div className="modal-backdrop" onClick={onClose}></div>

      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        style={{ color: "black", maxWidth: 400, width: "90%" }}
      >
        <h2
          style={{
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "2rem",
            marginBottom: "1.5rem",
          }}
        >
          {mode === "profile" ? "Profile" : "Change Password"}
        </h2>

        {mode === "profile" && (
          <form onSubmit={handleSave}>
            <label style={labelStyle}>
              Email:
              <input
                type="email"
                value={user.email}
                disabled
                style={{ ...inputStyle, opacity: 0.6 }}
              />
            </label>

            <label style={labelStyle}>
              First Name:
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                style={inputStyle}
              />
            </label>

            <label style={labelStyle}>
              Last Name:
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                style={inputStyle}
              />
            </label>

            <button type="submit" style={submitButtonStyle}>
              Save
            </button>

            <button
              type="button"
              onClick={() => setMode("password")}
              style={{ ...submitButtonStyle, marginTop: "0.5rem" }}
            >
              Change Password
            </button>
          </form>
        )}

        {mode === "password" && (
          <form onSubmit={handleChangePassword}>
            <label style={labelStyle}>
              Old Password:
              <input
                type="password"
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                style={inputStyle}
              />
            </label>

            <label style={labelStyle}>
              New Password:
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                style={inputStyle}
              />
            </label>

            <label style={labelStyle}>
              Confirm New Password:
              <input
                type="password"
                required
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                style={inputStyle}
              />
            </label>

            {message && (
              <p
                style={{
                  color: message.startsWith("✅") ? "green" : "red",
                  textAlign: "center",
                }}
              >
                {message}
              </p>
            )}

            <button type="submit" style={submitButtonStyle}>
              Update Password
            </button>

            <button
              type="button"
              onClick={() => setMode("profile")}
              style={{ ...submitButtonStyle, marginTop: "0.5rem" }}
            >
              Back
            </button>
          </form>
        )}
      </div>
    </>
  );
};

const inputStyle = {
  backgroundColor: "#f5f5dc",
  color: "black",
  width: "100%",
  padding: "0.6rem",
  borderRadius: "6px",
  border: "1px solid #ccc",
  marginTop: "0.3rem",
};

const labelStyle = {
  display: "block",
  marginBottom: "0.6rem",
  color: "black",
  fontWeight: "500",
};

const submitButtonStyle = {
  width: "100%",
  padding: "0.75rem",
  backgroundColor: "#e0dfd5",
  border: "none",
  borderRadius: "10px",
  fontWeight: "bold",
  cursor: "pointer",
  color: "black",
  fontSize: "1rem",
  marginTop: "1rem",
};

export default ProfileModal;

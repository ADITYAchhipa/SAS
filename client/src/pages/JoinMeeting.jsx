// src/pages/JoinMeeting.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function JoinMeeting() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const userId = "guest_" + Math.floor(Math.random() * 10000);

  const joinMeeting = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/join-meeting", {
        params: { user_id: userId, meetingCode: code },
      });

      // Save details for call page
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("apiKey", res.data.apiKey);
      localStorage.setItem("userId", userId);
      localStorage.setItem("meetingCode", code);

      navigate("/call");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Failed to join meeting");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Join Meeting</h1>
      <input
        placeholder="Enter meeting code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button onClick={joinMeeting}>Join</button>
    </div>
  );
}

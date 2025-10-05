// src/pages/CreateMeeting.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateMeeting() {
  const [meetingCode, setMeetingCode] = useState("");
  const navigate = useNavigate();
  const userId = "host_" + Math.floor(Math.random() * 10000); // Temporary ID

  const createMeeting = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/create-meeting", {
        params: { user_id: userId },
      });

      setMeetingCode(res.data.meetingCode);
      // Save details for call page
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("apiKey", res.data.apiKey);
      localStorage.setItem("userId", userId);
      localStorage.setItem("meetingCode", res.data.meetingCode);
    } catch (err) {
      console.error(err);
    }
  };

  const goToCall = () => {
    navigate("/call");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Create Meeting</h1>
      <button onClick={createMeeting}>Create Meeting</button>
      {meetingCode && (
        <div>
          <p>Meeting Code: <b>{meetingCode}</b></p>
          <button onClick={goToCall}>Start Call</button>
        </div>
      )}
    </div>
  );
}

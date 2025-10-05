// src/pages/CallPage.jsx
import React, { useEffect, useState } from "react";
import { StreamVideoClient, StreamVideo } from "@stream-io/video-react-sdk";

export default function CallPage() {
  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);

  useEffect(() => {
    const apiKey = localStorage.getItem("apiKey");
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    const meetingCode = localStorage.getItem("meetingCode");

    if (!apiKey || !token || !userId || !meetingCode) {
      alert("Missing meeting info. Please create or join a meeting first.");
      return;
    }

    const clientInstance = new StreamVideoClient({
      apiKey,
      user: { id: userId },
      token,
    });

    const callInstance = clientInstance.call("default", meetingCode);
    callInstance.join({ create: true });

    setClient(clientInstance);
    setCall(callInstance);

    return () => {
      callInstance.leave();
      clientInstance.disconnectUser();
    };
  }, []);

  if (!client || !call) return <p>Loading call...</p>;

  return (
    <StreamVideo client={client}>
      <div>
        <h2>Meeting: {localStorage.getItem("meetingCode")}</h2>
        {/* You can add <CallUI /> from SDK here */}
      </div>
    </StreamVideo>
  );
}

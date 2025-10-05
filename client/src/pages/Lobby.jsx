import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createMeeting, joinMeeting } from "../lib/api";

export default function Lobby() {
  const [name, setName] = useState("");
  const [meetingCode, setMeetingCode] = useState("");
  const navigate = useNavigate();

  const handleCreate = async () => {
    const { token, meetingCode, apiKey } = await createMeeting(name);
    navigate(`/call/${meetingCode}`, { state: { token, apiKey, name } });
  };

  const handleJoin = async () => {
    const { token, apiKey } = await joinMeeting(name);
    navigate(`/call/${meetingCode}`, { state: { token, apiKey, name } });
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Lobby</h1>
      <input
        placeholder="Your name"
        value={name}
        onChange={e => setName(e.target.value)}
        className="border p-2"
      />
      <div>
        <button onClick={handleCreate} className="bg-green-500 text-white px-4 py-2 mr-2">
          Create Meeting
        </button>
        <input
          placeholder="Meeting code"
          value={meetingCode}
          onChange={e => setMeetingCode(e.target.value)}
          className="border p-2"
        />
        <button onClick={handleJoin} className="bg-blue-500 text-white px-4 py-2">
          Join Meeting
        </button>
      </div>
    </div>
  );
}

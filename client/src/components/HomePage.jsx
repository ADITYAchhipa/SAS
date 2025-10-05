import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const handleJoinMeeting = () => {
    // For simplicity, we use a static call ID
    // In real case, you could fetch from server
    const callId = "my-meeting-room";

    navigate(`/call/${callId}`);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <button
        onClick={handleJoinMeeting}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Join Meeting
      </button>
    </div>
  );
};

export default HomePage;

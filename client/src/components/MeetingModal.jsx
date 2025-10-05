"use client";

import { useState, useEffect, useRef } from "react";
import { CameraIcon, MicIcon, SettingsIcon } from "lucide-react";

export default function MeetingSetup() {
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [meetingId] = useState("6d158158-1357-debe-a097-c2a938900914");
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [devices, setDevices] = useState({
    cameras: [],
    microphones: [],
    speakers: []
  });
  const [selectedDevices, setSelectedDevices] = useState({
    camera: "",
    microphone: "",
    speaker: ""
  });

  useEffect(() => {
    const enableStream = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Error accessing media devices:", err);
      }
    };

    enableStream();
    loadDevices();

    return () => {
      if (stream) {
        stopAllTracks(stream);
      }
    };
  }, []);

  const loadDevices = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cameras = devices.filter((device) => device.kind === "videoinput");
      const microphones = devices.filter(
        (device) => device.kind === "audioinput"
      );
      const speakers = devices.filter(
        (device) => device.kind === "audiooutput"
      );

      setDevices({ cameras, microphones, speakers });

      if (cameras.length > 0) {
        setSelectedDevices((prev) => ({
          ...prev,
          camera: cameras[0].deviceId
        }));
      }
      if (microphones.length > 0) {
        setSelectedDevices((prev) => ({
          ...prev,
          microphone: microphones[0].deviceId
        }));
      }
    } catch (error) {
      console.error("Error loading devices:", error);
    }
  };

  const stopAllTracks = (stream) => {
    stream.getTracks().forEach((track) => {
      track.stop();
    });
  };

  const toggleCamera = async () => {
    if (isCameraOn) {
      if (stream) {
        const videoTracks = stream.getVideoTracks();
        videoTracks.forEach((track) => {
          track.stop();
          stream.removeTrack(track);
        });
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }
      }
      setIsCameraOn(false);
    } else {
      try {
        const constraints = {
          video: selectedDevices.camera
            ? { deviceId: { exact: selectedDevices.camera } }
            : true,
          audio: false
        };

        const newVideoStream = await navigator.mediaDevices.getUserMedia(
          constraints
        );
        const videoTrack = newVideoStream.getVideoTracks()[0];

        if (stream) {
          stream.addTrack(videoTrack);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } else {
          setStream(newVideoStream);
          if (videoRef.current) {
            videoRef.current.srcObject = newVideoStream;
          }
        }
        setIsCameraOn(true);
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    }
  };

  const toggleMic = () => {
    if (stream) {
      const audioTracks = stream.getAudioTracks();
      audioTracks.forEach((track) => {
        track.enabled = !isMicOn;
      });
    }
    setIsMicOn(!isMicOn);
  };

  const handleDeviceChange = async (deviceType, deviceId) => {
    setSelectedDevices((prev) => ({ ...prev, [deviceType]: deviceId }));

    if (deviceType === "camera" && isCameraOn) {
      try {
        const constraints = {
          video: { deviceId: { exact: deviceId } },
          audio: false
        };

        const newVideoStream = await navigator.mediaDevices.getUserMedia(
          constraints
        );
        const newVideoTrack = newVideoStream.getVideoTracks()[0];

        if (stream) {
          stream.getVideoTracks().forEach((track) => {
            stream.removeTrack(track);
            track.stop();
          });

          stream.addTrack(newVideoTrack);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        }
      } catch (err) {
        console.error("Error changing camera:", err);
      }
    }
  };

  const handleJoinMeeting = () => {
    alert("Joining meeting...");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      <div className="w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Camera Preview Section */}
          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col">
            <div className="mb-4">
              <h1 className="text-xl font-semibold text-gray-800">
                Camera Preview
              </h1>
              <p className="text-sm text-gray-500">Make sure you look good</p>
            </div>

            {/* Fixed aspect ratio preview */}
            <div className="relative bg-gray-200 rounded-lg overflow-hidden w-full aspect-video">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="absolute inset-0 w-full h-full object-cover"
              />
              {!isCameraOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-80">
                  <p className="text-white font-medium">Camera is off</p>
                </div>
              )}
            </div>
          </div>

          {/* Meeting Details Section */}
          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Meeting Details
              </h2>
              <p className="text-sm text-gray-500 break-all mt-1">{meetingId}</p>
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                {/* Camera Control */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <CameraIcon className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Camera</p>
                      <p className="text-sm text-gray-500">
                        {isCameraOn ? "On" : "Off"}
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isCameraOn}
                      onChange={toggleCamera}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                {/* Microphone Control */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <MicIcon className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Microphone</p>
                      <p className="text-sm text-gray-500">
                        {isMicOn ? "On" : "Off"}
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isMicOn}
                      onChange={toggleMic}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                {/* Settings Control */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <SettingsIcon className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Settings</p>
                      <p className="text-sm text-gray-500">Configure devices</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="text-sm text-emerald-600 font-medium hover:text-emerald-500"
                  >
                    Configure
                  </button>
                </div>

                {/* Device Settings */}
                {showSettings && (
                  <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Camera
                      </label>
                      <select
                        value={selectedDevices.camera}
                        onChange={(e) =>
                          handleDeviceChange("camera", e.target.value)
                        }
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        {devices.cameras.map((camera, idx) => (
                          <option key={camera.deviceId} value={camera.deviceId}>
                            {camera.label || `Camera ${idx + 1}`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Microphone
                      </label>
                      <select
                        value={selectedDevices.microphone}
                        onChange={(e) =>
                          handleDeviceChange("microphone", e.target.value)
                        }
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        {devices.microphones.map((microphone, idx) => (
                          <option
                            key={microphone.deviceId}
                            value={microphone.deviceId}
                          >
                            {microphone.label || `Microphone ${idx + 1}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Join Button */}
              <div className="mt-8 space-y-3">
                <button
                  onClick={handleJoinMeeting}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 px-4 rounded-lg transition-colors"
                >
                  Join Meeting
                </button>
                <p className="text-xs text-center text-gray-500">
                  Do not worry, our team is super friendly! We want you to
                  succeed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

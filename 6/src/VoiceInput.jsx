// src/components/VoiceInput.jsx
import React, { useEffect } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

const VoiceInput = ({ onVoiceInput, className = "" }) => {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  useEffect(() => {
    if (onVoiceInput) {
      onVoiceInput(transcript);
    }
  }, [transcript]);

  const handleStart = () => {
    resetTranscript();
    SpeechRecognition.startListening({
      continuous: true,
      language: "en-IN",
    });
  };

  const handleStop = () => {
    SpeechRecognition.stopListening();
  };

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="text-red-600 text-sm">
        ❌ Your browser doesn't support speech recognition.
      </div>
    );
  }

  return (
    <button
      onClick={listening ? handleStop : handleStart}
      className={`${className} ${listening ? "listening" : ""}`}
    >
      {listening ? "Stop" : "Speak"}
    </button>
  );
};

export default VoiceInput;

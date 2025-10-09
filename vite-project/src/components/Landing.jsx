
import React, { useEffect, useState } from "react";
import "../styles/Landing.css";

export default function Landing() {
  const [doneTyping, setDoneTyping] = useState(false);

  useEffect(() => {
    // typing duration = 3s (match CSS)
    const timer = setTimeout(() => {
      setDoneTyping(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen w-screen flex flex-col items-center justify-center">
      <div className="animated-gradient"></div>

      <div className="z-10 flex flex-col items-center justify-center text-white text-center">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to your new Social Media App
        </h1>
        <h2 className={`typing-effect ${doneTyping ? "done" : ""}`}>
          Global Social
        </h2>

        <p className="text-gray-100 mb-8 mt-4 text-center">
          Please login or create a new account to continue.
        </p>
        <div className="flex gap-4">
          <a
            href="/login"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition button-effect"
          >
            Login
          </a>
          <a
            href="/signup"
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition button-effect"
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}

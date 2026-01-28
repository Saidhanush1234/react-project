import React from "react";

export default function Header({ time }) {
  return (
    <div className="header">
      <h2>📝 Aptitude Exam Portal</h2>
      <div className="timer">⏰ Time Left: {time}s</div>
    </div>
  );
}

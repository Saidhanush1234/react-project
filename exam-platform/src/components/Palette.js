import React from "react";

export default function Palette({ questions, answers, jump }) {
  return (
    <div className="palette">
      {questions.map((q, i) => (
        <button
          key={i}
          className={answers[q.id] ? "answered" : "not-answered"}
          onClick={() => jump(i)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

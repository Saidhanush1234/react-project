import React from "react";

export default function QuestionCard({ question, selected, setSelected }) {
  return (
    <div className="card">
      <h3>{question.id}. {question.question}</h3>

      {question.options.map((opt, i) => (
        <label key={i} className="option">
          <input
            type="radio"
            name="option"
            checked={selected === opt}
            onChange={() => setSelected(opt)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}

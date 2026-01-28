import React, { useState, useEffect } from "react";
import "./App.css";
import questions from "./questions";
import Header from "./components/Header";
import QuestionCard from "./components/QuestionCard";
import Palette from "./components/Palette";

function App() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState("");
  const [time, setTime] = useState(300);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setSelected(answers[questions[index].id] || "");
  }, [index]);

  const saveAnswer = () => {
    setAnswers({ ...answers, [questions[index].id]: selected });
  };

  const next = () => {
    saveAnswer();
    if (index < questions.length - 1) setIndex(index + 1);
  };

  const prev = () => {
    saveAnswer();
    if (index > 0) setIndex(index - 1);
  };

  const submit = () => {
    saveAnswer();
    setSubmitted(true);
  };

  const score = questions.reduce(
    (acc, q) => (answers[q.id] === q.answer ? acc + 1 : acc),
    0
  );

  if (submitted) {
    return (
      <div className="result">
        <h1>🎉 Exam Completed</h1>
        <h2>Score: {score} / {questions.length}</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <Header time={time} />

      <div className="main">
        <QuestionCard
          question={questions[index]}
          selected={selected}
          setSelected={setSelected}
        />

        <Palette
          questions={questions}
          answers={answers}
          jump={(i) => setIndex(i)}
        />
      </div>

      <div className="nav">
        <button onClick={prev}>Previous</button>
        <button onClick={next}>Next</button>
        <button className="submit" onClick={submit}>Submit</button>
      </div>
    </div>
  );
}

export default App;


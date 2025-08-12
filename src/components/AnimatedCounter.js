import React, { useEffect, useState } from "react";
import "../styles/animatedCounter.css";

const stats = [
  { label: "Years Of Experience", value: 10, suffix: "+" },
  { label: "Guarantee Booking", value: 750, suffix: "+" },
  { label: "Tatkal Booking", value: 575, suffix: "+" },
  { label: "Happy Clients", value: 189, suffix: "+" },
];

const AnimatedStat = ({ val, label, suffix }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = val;
    if (start === end) return;
    let duration = 1200;
    let stepTime = Math.abs(Math.floor(duration / end));
    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [val]);
  return (
    <div className="stat-card">
      <div className="stat-num">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const AnimatedCounter = () => (
  <section className="counter-section">
    <h2 className="counter-head">A quick statistics of our business</h2>
    <div className="counter-subhead">Our business in numbers: A quick statistical overview</div>
    <div className="counters-row">
      {stats.map((stat, idx) => (
        <AnimatedStat
          key={idx}
          val={stat.value}
          label={stat.label}
          suffix={stat.suffix}
        />
      ))}
    </div>
  </section>
);

export default AnimatedCounter;

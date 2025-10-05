import React, { useEffect, useState } from "react";
import "../App.css";

const ProBar = ({ progress }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimatedProgress(progress), 100);
  }, [progress]);

  return (
    <div className="outer">
      <div
        className="inner"
        // style={{ width: `${progress}%` }}
        style={{
          transform: `translateX(${animatedProgress - 100}%)`,
          color: animatedProgress < 5 ? "black" : "white",
        }}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemax={100}
        aria-valuemin={0}
      >
        {progress}%
      </div>
    </div>
  );
};

const ProgressBar = () => {
  const bars = [4, 5, 10, 30, 60, 90, 100];
  return (
    <div>
      <h1>Progress Bar</h1>

      {bars.map((value, index) => (
        <ProBar key={index} progress={value} />
      ))}
    </div>
  );
};

export default ProgressBar;

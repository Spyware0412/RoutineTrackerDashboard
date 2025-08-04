import React, { useState, useEffect } from "react";
import Clock from "react-clock";
import 'react-clock/dist/Clock.css';

const AnalogClock = () => {
  const [value, setValue] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-14 right-4 z-50 bg-white shadow-md rounded-full p-2">
      <Clock value={value} size={100} />
    </div>
  );
};

export default AnalogClock;

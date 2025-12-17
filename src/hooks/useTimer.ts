import { useState, useEffect } from "react";
import dayjs from "dayjs";

interface TimerData {
  hours: string;
  minutes: string;
  seconds: string;
  dayIndex: number;
  month: string;
  date: string;
  year: string;
}

export const useTimer = (): TimerData => {
  const [time, setTime] = useState(dayjs());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(dayjs());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return {
    hours: time.format("HH"),
    minutes: time.format("mm"),
    seconds: time.format("ss"),
    dayIndex: time.day(),
    month: time.format("MM"),
    date: time.format("DD"),
    year: time.format("YYYY"),
  };
};

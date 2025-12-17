import { useTimer } from "@/hooks/useTimer";
import { useWeather } from "@/hooks/useWeather";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Home = () => {
  const { hours, minutes, seconds, dayIndex, month, date, year } = useTimer();
  const { temperature, isLoading, error } = useWeather();

  return (
    <div className="h-screen w-screen bg-black flex items-center justify-center p-[2vw] overflow-hidden">
      <div className="flex items-center justify-between w-full h-full max-w-[96vw]">
        {/* Days of Week */}
        <div className="flex flex-col justify-center gap-[1.5vh] shrink-0">
          {DAYS.map((day, index) => (
            <span
              key={day}
              className={`font-display font-bold tracking-wide transition-colors ${
                index === dayIndex ? "text-emerald-400" : "text-white/30"
              }`}
              style={{
                fontSize: "clamp(0.8rem, 2.2vw, 3.5rem)",
              }}
            >
              {day}
            </span>
          ))}
        </div>

        {/* Main Time Display */}
        <div className="flex items-center justify-center flex-1">
          <div
            className="text-white font-timer tracking-wider flex items-start"
            style={{
              fontSize: "clamp(6rem, 28vw, 70rem)",
              textShadow: "0 0 40px rgba(255,255,255,0.3)",
            }}
          >
            <span>{hours}</span>
            <span className="animate-pulse mx-[0.3vw]">:</span>
            <span className="timer-seconds" data-seconds={seconds}>
              {minutes}
            </span>
          </div>
        </div>

        {/* Right Side Info */}
        <div className="flex flex-col items-end justify-center gap-[3vh] shrink-0">
          {/* Temperature */}
          <div className="flex flex-col items-end">
            <div
              className={`font-display font-bold uppercase tracking-widest ${
                error ? "text-red-400/50" : "text-white/30"
              }`}
              style={{
                fontSize: "clamp(0.5rem, 1.2vw, 2rem)",
              }}
              title={error || undefined}
            >
              Temp
            </div>
            <div
              className={`font-display font-bold ${
                error ? "text-red-400/60" : "text-emerald-400"
              }`}
              style={{
                fontSize: "clamp(1.5rem, 5vw, 8rem)",
                lineHeight: "1",
              }}
            >
              {isLoading ? "--" : temperature ?? "--"}
              <span
                style={{
                  fontSize: "0.4em",
                }}
              >
                °C
              </span>
            </div>
          </div>

          {/* Date */}
          <div className="flex flex-col items-end">
            <div
              className="text-white/30 font-display font-bold uppercase tracking-widest"
              style={{
                fontSize: "clamp(0.5rem, 1.2vw, 2rem)",
              }}
            >
              Date
            </div>
            <div
              className="text-emerald-400 font-display font-bold"
              style={{
                fontSize: "clamp(1.5rem, 5vw, 8rem)",
                lineHeight: "1",
              }}
            >
              {month}.{date}
            </div>
            <div
              className="text-emerald-400/60 font-display font-bold"
              style={{
                fontSize: "clamp(0.8rem, 2.5vw, 4rem)",
                lineHeight: "1.2",
              }}
            >
              {year}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

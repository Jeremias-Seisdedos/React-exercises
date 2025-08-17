import { useTimer } from "../../hooks/use-timer";

export function Timer() {
    const { time, isRunning, pause, start, reset } = useTimer(10, () => {
        console.log("Timer ended");
    });

    return (
        <div>
            <h1>Timer: {time}</h1>
            <button onClick={start} disabled={isRunning}>Start</button>
            <button onClick={pause} disabled={!isRunning}>Pause</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}
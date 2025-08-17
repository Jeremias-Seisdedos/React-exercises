/*Crea un hook useTimer que:

Maneje un temporizador.
Permita pausar/reanudar.
Tenga función de reset.
Ejecute callback cuando llegue a cero. */

import { useState, useEffect, useCallback } from "react";

export function useTimer(initialTime: number, onEnd?: () => void) {
  const [time, setTime] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const start = useCallback(() => {
    setIsRunning(true);
  }, []);

  const reset = useCallback(() => {
    setTime(initialTime);
    setIsRunning(false);
  }, [initialTime]);

useEffect(() => {

    
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          if (onEnd) onEnd();
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, onEnd]);

  return { time, isRunning, pause, start, reset };
}

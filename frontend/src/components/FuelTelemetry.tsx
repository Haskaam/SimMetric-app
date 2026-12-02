import { useRef, useEffect, useState } from "react";

type FuelTelemetryProps = {
    fuel: number | null;
    lapCompleted: number | null;
}

function FuelTelemetry({fuel, lapCompleted}: FuelTelemetryProps) {
    const previousLap = useRef<number | null>(null);
    const previousFuel = useRef<number | null>(null);
    const [fuelHistory, setFuelHistory] = useState<number[]>([]);

    useEffect(() => {
    if (lapCompleted === null || fuel === null) {
        return;
    }

    if (previousLap.current === null || previousFuel.current === null) {
        previousLap.current = lapCompleted;
        previousFuel.current = fuel;
        return;
    }

    if (lapCompleted < previousLap.current) {
        previousLap.current = lapCompleted;
        previousFuel.current = fuel;
        setFuelHistory([]);
        return;
    }

    if (lapCompleted > previousLap.current) {
        const fuelUsed = previousFuel.current - fuel;

        if (fuelUsed > 0) {
            setFuelHistory(previous => [...previous, fuelUsed]);
        }

        previousFuel.current = fuel;
        previousLap.current = lapCompleted;
    }

}, [lapCompleted, fuel]);

const totalFuelUsed = fuelHistory.reduce(
    (sum, fuelUsed) => sum + fuelUsed,
    0
);

const averageFuel = fuelHistory.length > 0 
? totalFuelUsed / fuelHistory.length : null;

const lapsRemaining = fuel !== null && averageFuel !== null && averageFuel > 0
    ? fuel / averageFuel : null;

    return (
        <div>
            <h3>Fuel level: {fuel !== null ? `${fuel.toFixed(2)} L` : "N/A"}</h3>
            <p>Avg fuel: {averageFuel !== null ? `${averageFuel.toFixed(2)} L/lap` : "N/A"}</p>
            <p>Fuel laps: {lapsRemaining !== null ? lapsRemaining.toFixed(1) : "N/A"}</p>
        </div>
    );
}

export default FuelTelemetry;
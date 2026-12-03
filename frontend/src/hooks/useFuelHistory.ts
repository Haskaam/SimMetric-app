import { useState, useRef, useEffect } from "react";

type FuelHistoryProps = {
    fuel: number | null;
    lapCompleted: number | null;
};

function useFuelHistory({ fuel, lapCompleted }: FuelHistoryProps) {

    const [fuelHistory, setFuelHistory] = useState<number[]>([]);

    const previousLap = useRef<number | null>(null);
    const previousFuel = useRef<number | null>(null);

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
    ? totalFuelUsed / fuelHistory.length
    : null;

const lapsRemaining =
    fuel !== null && averageFuel !== null && averageFuel > 0
        ? fuel / averageFuel
        : null;

    return {
        fuelHistory,
        averageFuel,
        lapsRemaining
    };
}

export default useFuelHistory;
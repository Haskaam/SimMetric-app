
import { useEffect, useRef, useState } from "react";
import type { TelemetrySnapshot, TireData } from "../types/telemetry";

export type LapTelemetry = {
    lap: number;
    fuelUsed: number | null;
    lapTime: number | null;
    tireLF: number | null;
    tireRF: number | null;
    tireLR: number | null;
    tireRR: number | null;
};

function getTireWear(tire: TireData | undefined): number | null {
    if (!tire) return null;

    const values = [
        tire.leftWear,
        tire.middleWear,
        tire.rightWear
    ];

    if (values.some(value => value === null)) {
        return null;
    }

    const average = values.reduce<number>(
        (sum, value) => sum + (value ?? 0),
        0
    ) / 3;

    return Number((average * 100).toFixed(2));
}

function useLapTelemetry(snapshot: TelemetrySnapshot | null) {
    const [lapHistory, setLapHistory] = useState<LapTelemetry[]>([]);

    const previousLap = useRef<number | null>(null);
    const previousSession = useRef<string | null>(null);
    const previousSessionTime = useRef<number | null>(null);

    const player = snapshot?.player;
    const lapCompleted = player?.lapCompleted ?? null;
    const sessionNum = snapshot?.session?.sessionNum ?? null;
    const sessionTime = snapshot?.session?.sessionTimeSeconds ?? null;
    const carIdx = player?.carIdx ?? null;

    const fuelUsed = player?.fuel?.lastLapUsageLiters ?? null;
    const lapTime = player?.lastLapTime ?? null;
    const tires = player?.tires;

    useEffect(() => {
        if (!snapshot?.connected || lapCompleted === null || lapCompleted < 0) {
            return;
        }

        const sessionKey = `${sessionNum}-${carIdx}`;

        const sessionChanged =
            previousSession.current !== sessionKey;

        const timeReset =
            sessionTime !== null &&
            previousSessionTime.current !== null &&
            sessionTime < previousSessionTime.current;

        if (sessionChanged || timeReset) {
            previousSession.current = sessionKey;
            previousSessionTime.current = sessionTime;
            previousLap.current = lapCompleted;
            setLapHistory([]);
            return;
        }

        previousSessionTime.current = sessionTime;

        if (previousLap.current === null) {
            previousLap.current = lapCompleted;
            return;
        }

        if (lapCompleted < previousLap.current) {
            previousLap.current = lapCompleted;
            setLapHistory([]);
            return;
        }

        if (lapCompleted > previousLap.current) {
            const previous = previousLap.current;
            previousLap.current = lapCompleted;

            if (lapCompleted !== previous + 1) {
                return;
            }

            const newLap: LapTelemetry = {
                lap: lapCompleted,
                fuelUsed:
                    fuelUsed !== null && fuelUsed > 0
                        ? fuelUsed
                        : null,
                lapTime:
                    lapTime !== null && lapTime > 0
                        ? lapTime
                        : null,
                tireLF: getTireWear(tires?.lf),
                tireRF: getTireWear(tires?.rf),
                tireLR: getTireWear(tires?.lr),
                tireRR: getTireWear(tires?.rr)
            };

            setLapHistory(history => [...history, newLap]);

            console.log("[SimMetric] Lap saved:", newLap);
        }
    }, [
        snapshot?.connected,
        lapCompleted,
        sessionNum,
        sessionTime,
        carIdx,
        fuelUsed,
        lapTime,
        tires
    ]);

    return { lapHistory };
}

export default useLapTelemetry;

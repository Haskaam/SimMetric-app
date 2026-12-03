
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import type { LapTelemetry } from "../hooks/useLapTelemetry";
import { formatTime } from "../utlis/formatTime";

type ChartType = "fuel" | "lapTime" | "tires";

type Props = {
    type: ChartType;
    data: LapTelemetry[];
};

function TelemetryChart({ type, data }: Props) {
    const titles = {
        fuel: "Fuel Consumption",
        lapTime: "Lap Times",
        tires: "Tire Wear"
    };

    return (
        <div className="telemetry-chart">
            <h2>{titles[type]}</h2>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="lap"
                        type="number"
                        domain={["dataMin", "dataMax"]}
                        allowDecimals={false}
                    />

                    <YAxis 
                    width={80}
                    tickFormatter={(value: number) => 
                            type === "lapTime" ? formatTime(value) : String(value)
                        } 
                    />

                    <Tooltip
                        formatter={(value) => {
                            if (typeof value !== "number") {
                                return ["-", ""];
                            }

                            if (type === "lapTime") {
                                return [formatTime(value), "Lap Time"];
                            }

                            const unit = type === "fuel" ? "L" : "%";

                            return [`${value.toFixed(2)} ${unit}`, ""];
                        }}
                    />

                    <Legend />

                    {type === "fuel" && (
                        <Line
                            type="monotone"
                            dataKey="fuelUsed"
                            name="Fuel / Lap"
                            stroke="#00df82"
                            connectNulls={false}
                            dot
                        />
                    )}

                    {type === "lapTime" && (
                        <Line
                            type="monotone"
                            dataKey="lapTime"
                            name="Lap Time"
                            stroke="#00cfff"
                            connectNulls={false}
                            dot
                        />
                    )}

                    {type === "tires" && (
                        <>
                            <Line
                                dataKey="tireLF"
                                name="Front Left"
                                stroke="#00df82"
                                connectNulls={false}
                            />
                            <Line
                                dataKey="tireRF"
                                name="Front Right"
                                stroke="#00cfff"
                                connectNulls={false}
                            />
                            <Line
                                dataKey="tireLR"
                                name="Rear Left"
                                stroke="#ffb020"
                                connectNulls={false}
                            />
                            <Line
                                dataKey="tireRR"
                                name="Rear Right"
                                stroke="#ff5577"
                                connectNulls={false}
                            />
                        </>
                    )}
                </LineChart>
            </ResponsiveContainer>

            {data.length === 0 && (
                <p>Waiting for completed laps...</p>
            )}
        </div>
    );
}

export default TelemetryChart;

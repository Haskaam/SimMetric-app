import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

type FuelChartProps = {
    fuelHistory: number[];
};

function FuelChart({ fuelHistory }: FuelChartProps) {

    const chartData = fuelHistory.map((fuelUsed, index) => ({
        lap: index + 1,
        fuelUsed: fuelUsed
    }));

    return (
        <div>
            <h2>Fuel Consumption</h2>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="lap" />
                    <YAxis />
                    <Tooltip />
                    <Line
                        type="monotone"
                        dataKey="fuelUsed"
                        stroke="#00df82"
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

export default FuelChart;
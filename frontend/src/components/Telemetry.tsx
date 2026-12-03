import type { ComponentProps } from "react";
import DashboardLayout from "../components/DashboardLayout";
import useLapTelemetry from "../hooks/useLapTelemetry";
import TelemetryChart from "./TelemetryChart";

type TelemetryProps = {
    snapshot: ComponentProps<typeof DashboardLayout>["snapshot"];
};

function Telemetry({ snapshot }: TelemetryProps) {
    const { lapHistory } = useLapTelemetry(snapshot ?? null);

    return (
        <div className="telemetry-page">
            <h2>SimMetric Telemetry Analysis</h2>

            <div className="telemetry-charts">
                <TelemetryChart type="fuel" data={lapHistory} />
                <TelemetryChart type="lapTime" data={lapHistory} />
                <TelemetryChart type="tires" data={lapHistory} />
            </div>
        </div>
    );
}

export default Telemetry;

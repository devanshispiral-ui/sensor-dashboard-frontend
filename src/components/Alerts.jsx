import React from 'react';
import useSensorStore from '../store/sensorStore';

const ALERT_THRESHOLD = 100; // Define your anomaly threshold

const Alerts = () => {
  const latestDataPoint = useSensorStore((state) =>
    state.sensorData.length > 0 ? state.sensorData[state.sensorData.length - 1] : null
  );

  const isAnomaly = latestDataPoint && latestDataPoint.value > ALERT_THRESHOLD;

  return (
    <div className="card space-y-4">
      <h2>Alert System</h2>
      {isAnomaly ? (
        <div className="alert-badge danger">
          Anomaly Detected! Value: {latestDataPoint.value}
        </div>
      ) : (
        <div className="alert-badge success">System Nominal</div>
      )}
      <p className="alert-threshold">Threshold: &gt; {ALERT_THRESHOLD}</p>
    </div>
  );
};

export default Alerts;
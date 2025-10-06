import React, { useMemo } from 'react';
import useSensorStore from '../store/sensorStore';

const Statistics = () => {
  const sensorData = useSensorStore((state) => state.sensorData);

  const stats = useMemo(() => {
    if (sensorData.length === 0) {
      return { min: 0, max: 0, avg: 0 };
    }
    const values = sensorData.map((data) => data.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    return { min, max, avg: parseFloat(avg.toFixed(2)) };
  }, [sensorData]);

  return (
    <div className="card animate-slide-up">
      <div className="card-header">
        <div className="status-icon status-info">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h2>Aggregated Statistics</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-item stat-min">
          <div className="stat-icon-wrapper">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
            </svg>
          </div>
          <div className="stat-content">
            <p className="stat-label">Minimum Value</p>
            <span className="metric">{stats.min.toFixed(2)}</span>
          </div>
        </div>

        <div className="stat-item stat-max">
          <div className="stat-icon-wrapper">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div className="stat-content">
            <p className="stat-label">Maximum Value</p>
            <span className="metric">{stats.max.toFixed(2)}</span>
          </div>
        </div>

        <div className="stat-item stat-avg">
          <div className="stat-icon-wrapper">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
            </svg>
          </div>
          <div className="stat-content">
            <p className="stat-label">Average Value</p>
            <span className="metric">{stats.avg}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
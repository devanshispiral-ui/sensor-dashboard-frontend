import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import useSensorStore from '../store/sensorStore';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const LiveChart = () => {
  const sensorData = useSensorStore((state) => state.sensorData);

  const chartData = useMemo(() => {
    // Performance: Only display the last 100 data points on the chart
    const sampledData = sensorData.slice(-100);
    return {
      labels: sampledData.map((data) => new Date(data.timestamp).toLocaleTimeString()),
      datasets: [
        {
          label: 'Sensor Value',
          data: sampledData.map((data) => data.value),
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          fill: true,
          borderWidth: 3,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: 'rgb(59, 130, 246)',
          pointHoverBorderColor: '#fff',
          pointHoverBorderWidth: 2,
        },
      ],
    };
  }, [sensorData]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false, // Turn off animation for real-time data
    interaction: {
      mode: 'nearest',
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1e293b',
        bodyColor: '#475569',
        borderColor: '#e2e8f0',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          title: (context) => `Time: ${context[0].label}`,
          label: (context) => `Value: ${context.parsed.y.toFixed(2)}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxRotation: 0,
          autoSkipPadding: 20,
          color: '#64748b',
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: '#f1f5f9',
        },
        ticks: {
          color: '#64748b',
          font: {
            size: 11,
          },
        },
      },
    },
  };

  return (
    <div className="card card-large animate-fade-in">
      <div className="card-header card-header-large">
        <div className="header-content">
          <div className="status-icon status-primary">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
            </svg>
          </div>
          <div>
            <h2>Live Sensor Readings</h2>
            <p className="card-subtitle">Real-time data stream visualization</p>
          </div>
        </div>
        <div className="live-badge">
          <span className="live-dot"></span>
          <span>Live</span>
        </div>
      </div>
      <div className="chart-container">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};

export default LiveChart;
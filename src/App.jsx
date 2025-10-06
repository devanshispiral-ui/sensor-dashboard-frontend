import React, { useEffect } from 'react';
import signalRService from './services/signalRService';
import useSensorStore from './store/sensorStore';
import LiveChart from './components/LiveChart';
import Statistics from './components/Statistics';
import Alerts from './components/Alerts';
import './App.css';

function App() {
   // Assuming your Zustand store has an `addData` or `addDataPoint` function
    const addDataPoint = useSensorStore((state) => state.addDataPoint);
  // 1. Get the start/stop functions from your store
  const startBatchProcessing = useSensorStore((state) => state.startBatchProcessing);
  const stopBatchProcessing = useSensorStore((state) => state.stopBatchProcessing);

  useEffect(() => {
    // 2. Start the processing interval when the app loads
    startBatchProcessing();

    // Tell the service what to do when it receives data
    signalRService.onReceiveSensorData(addDataPoint);

    // Start the connection and handle success or failure
    signalRService.startConnection()
      .then(() => {
        console.log("SignalR Connected successfully!");
      })
      .catch((err) => {
        console.error("SignalR Connection Error: ", err);
      });

    // Clean up when the component is unmounted
    return () => {
      signalRService.stopConnection();
      // 3. It's good practice to also stop the interval on cleanup
      stopBatchProcessing();
    };
    // 4. Add the functions to the dependency array
  }, [addDataPoint, startBatchProcessing, stopBatchProcessing]);


  return (
    <div className="app-container">
      <div className="background-gradient"></div>
      <div className="background-pattern"></div>
      
      <header className="dashboard-header">
        <div className="header-logo">
          <svg className="logo-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="header-text">
          <h1>Real-time Analytics Dashboard</h1>
          <p>Live sensor data stream via SignalR</p>
        </div>
        <div className="header-status">
          <div className="status-indicator">
            <span className="status-dot"></span>
            <span className="status-text">Connected</span>
          </div>
        </div>
      </header>

      <main className="dashboard-grid">
        <div className="main-content">
          <LiveChart />
        </div>
        <aside className="sidebar">
          <Statistics />
          <Alerts />
        </aside>
      </main>
    </div>
  );
}

export default App;
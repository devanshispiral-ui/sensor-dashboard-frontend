import { create } from 'zustand';

// Buffer to hold incoming data before processing
let dataBuffer = [];
// Interval timer for processing the buffer
let bufferInterval = null;

const useSensorStore = create((set, get) => ({
  sensorData: [],

  // This is the function SignalR will call for each new data point
  addDataPoint: (newData) => {
    dataBuffer.push(newData);
  },

  // Initialize the batch processing
  startBatchProcessing: () => {
    if (bufferInterval) return; // Ensure it only starts once

    bufferInterval = setInterval(() => {
      // If there's nothing new in the buffer, do nothing
      if (dataBuffer.length === 0) return;

      // Get the current buffered data and clear the buffer for the next batch
      const batch = [...dataBuffer];
      dataBuffer = [];

      set((state) => {
        const now = Date.now();
        // Add timestamps to all new data points in the batch
        const newDataWithTimestamps = batch.map((dataPoint) => ({
          ...dataPoint,
          timestamp: now,
        }));

        // Combine with existing state
        const updatedData = [...state.sensorData, ...newDataWithTimestamps];

        // Purge data older than 24 hours to manage memory
        const twentyFourHoursAgo = now - 24 * 60 * 60 * 1000;
        const filteredData = updatedData.filter(
          (dataPoint) => dataPoint.timestamp >= twentyFourHoursAgo
        );

        // We only keep the last 100,000 points to meet the performance requirement
        const cappedData = filteredData.slice(-100000);

        return { sensorData: cappedData };
      });
    }, 200); // Process the buffer every 200ms (5 times per second)
  },

  stopBatchProcessing: () => {
    if (bufferInterval) {
      clearInterval(bufferInterval);
      bufferInterval = null;
    }
  },
}));

export default useSensorStore;
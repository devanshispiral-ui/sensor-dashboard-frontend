import * as signalR from "@microsoft/signalr";

// This URL is now critical. It must point to your .NET backend's SignalR Hub.
const HUB_URL = "http://localhost:5022/sensorhub";

class SignalRService {
  constructor() {
    // This creates the actual SignalR connection object. It's no longer a fake object.
    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(HUB_URL)
      .withAutomaticReconnect() // Handles temporary network drops.
      .build();
  }

  /**
   * Starts the real connection to the SignalR Hub.
   * This is now an asynchronous network operation.
   */
  startConnection = () => {
    if (this.connection.state === signalR.HubConnectionState.Disconnected) {
      console.log("Attempting to connect to the real SignalR Hub...");
      return this.connection.start();
    }
    return Promise.resolve();
  };

  /**
   * Stops the real connection to the SignalR Hub.
   */
  stopConnection = () => {
    if (this.connection.state === signalR.HubConnectionState.Connected) {
      return this.connection.stop();
    }
    return Promise.resolve();
  };

  /**
   * This is how you listen for messages from the server.
   * The server will call the "ReceiveSensorData" method, and this function will be triggered.
   * @param {function} callback The function in your React component (from Zustand) that will receive the data.
   */
  onReceiveSensorData = (callback) => {
    // The string "ReceiveSensorData" is VERY important.
    // It must exactly match the method name your backend developer is using to send data.
    this.connection.on("ReceiveSensorData", callback);
  };
}

const signalRService = new SignalRService();
export default signalRService;
/*const http = require('http');
const EventEmitter = require('events');

const emitter = new EventEmitter();

// Create an HTTP server
const server = http.createServer((req, res) => {
  console.log('Request received:', req.url);

  if (req.url === '/fetch') {
    // Event listener for dataReady
    emitter.once('dataReady', (data) => {
      console.log('Event received with data:', data);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    });

    // Simulate async operation
    fetchData((err, data) => {
      if (err) {
        res.writeHead(500);
        return res.end('Error fetching data');
      }

      console.log('Callback received data:', data);
      // Emit event after callback
      emitter.emit('dataReady', data);
    });

  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome! Visit /fetch to trigger data event.');
  }
});

// Async function
function fetchData(callback) {
  console.log('Fetching data...');
  setTimeout(() => {
    const data = { user: 'Anuj', age: 25 };
    callback(null, data);
  }, 1000);
}

// Start the server
server.listen(3000, () => {
  console.log('✅ Server running at http://localhost:3000');
});
*/

console.log("Start");

// Simulate async task with callback
function fetchData(callback) {
  console.log("Fetching data...");

  // Simulate delay using setTimeout (async operation)
  setTimeout(() => {
    const data = { user: "Anuj", age: 25 };
    console.log("Data fetched!");
    callback(data); // invoke the callback when done
  }, 2000);
}

// Call the async function
fetchData((result) => {
  console.log("Callback executed with data:", result);
});

console.log("End");

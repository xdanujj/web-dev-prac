import React, { useEffect, useState } from 'react';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/user') // calling the Express API
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Fetch Data from Express API</h1>
      {user ? (
        <p>
          Name: {user.name} <br />
          Age: {user.age} <br />
          Country: {user.country}
        </p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default App;

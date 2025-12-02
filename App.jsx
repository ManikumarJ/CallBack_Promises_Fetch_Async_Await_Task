import React, { useEffect } from "react";

function App() {

  // Function that accepts a callback
  function processData(data, callback) {
    callback(data);
  }

  // Promise function
  function checkNumber(num) {
    return new Promise((resolve, reject) => {
      if (num > 10) {
        resolve("Number is greater than 10");
      } else {
        reject("Number is less than or equal to 10");
      }
    });
  }

  // Async/Await Example
  async function handleNumber() {
    try {
      const result = await checkNumber(5);
      console.log("Async/Await:", result);
    } catch (error) {
      console.log("Async/Await Error:", error);
    }
  }

  // Run code on component load
  useEffect(() => {
    processData("Hello from Callback!", (msg) => {
      console.log(msg);
    });

    // Using then / catch
    checkNumber(15)
      .then((res) => console.log("Then:", res))
      .catch((err) => console.log("Catch:", err));

    handleNumber();
  }, []);

  return (
    <div>
      <h1>Check Console Output</h1>
    </div>
  );
}

export default App;

import React, { useState } from "react";

function Counter() {
  // Initialize state for the count
  const [count, setCount] = useState(1);

  // Function to handle increment
  const increment = () => {
    setCount(count + 1);
  };

  // Function to handle decrement with a check to keep it above 1
  const decrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  return (
    <div  className="flex" style={{ textAlign: "center", marginTop: "0px" }}>
      {/* Minus button */}
      <button onClick={decrement}  className="border border-customBg text-center flex items-center justify-center  h-[5vh] w-[5vh] "  style={{ padding: "0px", fontSize: "30px",  }}>
        -
      </button>

      {/* Display the count */}
      <span   className="border border-customBg   flex items-center justify-center text-gray-500  h-[5vh] w-[5vh] " style={{ fontSize: "20px", fontWeight: "bold", }}>{count}</span>

      {/* Plus button */}
      <button onClick={increment}   className="border border-customBg flex items-center justify-center   h-[5vh] w-[5vh]  " style={{ padding: "0px", fontSize: "30px",  }}>
        +
      </button>
    </div>
  );
}

export default Counter;

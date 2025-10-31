import React, { useState } from 'react';

function CheckboxComponent() {
  // State to manage the checkbox
  const [isChecked, setIsChecked] = useState(false);

  // Handler for checkbox change
  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleCheckboxChange}
        />
        Check me!
      </label>

      {/* Display the checkbox state */}
      <p>{isChecked ? 'Checked' : 'Unchecked'}</p>
    </div>
  );
}

export default CheckboxComponent;

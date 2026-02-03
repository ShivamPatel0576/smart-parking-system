import { useState } from "react";

export default function AddSlot({ slots, setSlots }) {
  const [isEV, setIsEV] = useState(false);
  const [isCovered, setIsCovered] = useState(false);

  const addSlot = () => {
    setSlots([
      ...slots,
      {
        slotNo: slots.length + 1,
        isEVCharging: isEV,
        isCovered: isCovered,
        isOccupied: false
      }
    ]);
    setIsEV(false);
    setIsCovered(false);
  };

  return (
    <div>
      <h3>Add Slot</h3>
      <label>
        <input type="checkbox" checked={isEV}
          onChange={() => setIsEV(!isEV)} /> EV
      </label>
      <label style={{ marginLeft: 10 }}>
        <input type="checkbox" checked={isCovered}
          onChange={() => setIsCovered(!isCovered)} /> Covered
      </label>
      <br /><br />
      <button onClick={addSlot}>Add Parking Slot</button>
    </div>
  );
}

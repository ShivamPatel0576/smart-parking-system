import { useState } from "react";

const VEHICLE_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;

export default function RemoveVehicle({ slots, setSlots, setOutput }) {
  const [vehicleNo, setVehicleNo] = useState("");

  const handleChange = (e) => {
    let value = e.target.value.toUpperCase();
    if (value.length > 10) return;
    setVehicleNo(value);
  };

  const removeVehicle = () => {
    if (!VEHICLE_REGEX.test(vehicleNo)) {
      setOutput("❌ Invalid Vehicle Number");
      return;
    }

    const slot = slots.find(
      s => s.isOccupied && s.vehicleNumber === vehicleNo
    );

    if (!slot) {
      setOutput("❌ Vehicle not found");
      return;
    }

    setSlots(slots.map(s =>
      s.slotNo === slot.slotNo
        ? { ...s, isOccupied: false, vehicleNumber: null }
        : s
    ));

    setOutput(`🚗 Vehicle ${vehicleNo} removed from Slot ${slot.slotNo}`);
    setVehicleNo("");
  };

  return (
    <div>
      <h3>Remove Vehicle</h3>

      <input
        type="text"
        placeholder="AA12BB1234"
        value={vehicleNo}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={removeVehicle}>❌ Remove Vehicle</button>
    </div>
  );
}

import { useState } from "react";
import { parkVehicle } from "../utils";

const VEHICLE_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;

export default function ParkVehicle({ slots, setSlots, setOutput }) {
  const [vehicleNo, setVehicleNo] = useState("");

  const handleChange = (e) => {
    let value = e.target.value.toUpperCase();

    // ⛔ Limit length to 10 characters
    if (value.length > 10) return;

    setVehicleNo(value);
  };

  const park = (type) => {
    if (!VEHICLE_REGEX.test(vehicleNo)) {
      setOutput("❌ Invalid Vehicle Number (Format: AA12BB1234)");
      return;
    }

    const slot = parkVehicle(slots, type);

    if (!slot) {
      setOutput("❌ No slot available");
      return;
    }

    setSlots(slots.map(s =>
      s.slotNo === slot.slotNo
        ? { ...s, isOccupied: true, vehicleNumber: vehicleNo }
        : s
    ));

    setOutput(`✅ Vehicle ${vehicleNo} parked at Slot ${slot.slotNo}`);
    setVehicleNo("");
  };

  return (
    <div>
      <h3>Park Vehicle</h3>

      <input
        type="text"
        placeholder="AA12BB1234"
        value={vehicleNo}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={() => park("NORMAL")}>🚗 Park Normal</button>
      <button onClick={() => park("EV")}>⚡ Park EV</button>
      <button onClick={() => park("COVERED")}>🏠 Park EV+Covered</button>
    </div>
  );
}

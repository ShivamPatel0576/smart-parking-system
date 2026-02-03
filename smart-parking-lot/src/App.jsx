import { useState } from "react";
import AddSlot from "./components/AddSlot";
import ParkVehicle from "./components/ParkVehicle";
import RemoveVehicle from "./components/RemoveVehicle";
import SlotList from "./components/SlotList";
import Output from "./components/Output";

export default function App() {
  const [slots, setSlots] = useState([]);
  const [output, setOutput] = useState("");

  return (
    <div className="container">
      <h2>Smart Parking Lot System</h2>

      <AddSlot slots={slots} setSlots={setSlots} />

      <ParkVehicle
        slots={slots}
        setSlots={setSlots}
        setOutput={setOutput}
      />

      {/* 🆕 REMOVE BY VEHICLE NUMBER */}
      <RemoveVehicle
        slots={slots}
        setSlots={setSlots}
        setOutput={setOutput}
      />

      <SlotList slots={slots} setSlots={setSlots} />

      <Output output={output} />
    </div>
  );
}

export default function SlotList({ slots }) {
  if (slots.length === 0) {
    return <p><b>No parking slots added yet</b></p>;
  }

  return (
    <div>
      <h3>Parking Slot Status</h3>

      {slots.map(slot => (
        <div
          key={slot.slotNo}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px",
            margin: "6px 0",
            borderRadius: "6px",
            backgroundColor: slot.isOccupied ? "#fee2e2" : "#dcfce7",
            border: "1px solid #ccc"
          }}
        >
          <div>
            <b>Slot {slot.slotNo}</b>
            {" | "}
            {slot.isOccupied ? "🔴 FULL" : "🟢 FREE"}
            {" | "}
            {slot.isEVCharging ? "⚡ EV" : "🚗 Normal"}
            {" | "}
            {slot.isCovered ? "🏠 Covered" : "🌤 Open"}

            {slot.isOccupied && (
              <>
                {" | "}
                <b>Vehicle:</b> {slot.vehicleNumber}
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

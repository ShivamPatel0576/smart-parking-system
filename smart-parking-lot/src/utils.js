export function parkVehicle(slots, needsEV, needsCover) {
  for (let slot of slots) {
    if (slot.isOccupied) continue;
    if (needsEV && !slot.isEVCharging) continue;
    if (needsCover && !slot.isCovered) continue;
    return slot;
  }
  return null;
}

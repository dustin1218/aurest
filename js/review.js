// Booking step 2: review the saved draft, choose the payment plan, then create a pending reservation.
const user = getUser();
if (!user) location.replace("login.html?next=booking.html");
const d = store.get("aurest-draft");
const room = d && d.first && selectionRoom(d);
if (!room || !user) {
  location.replace("index.html#rooms");
} else {
  // sends people back to start if nothing to review

  const qty = Math.max(1, +d.rooms || 1),
    n = nightsBetween(d.checkin, d.checkout),
    total = roomChargeLines(d).reduce((sum, i) => sum + i.subtotal, 0);
  $("#review-list").innerHTML = [
    ["Name", `${d.first} ${d.last}`],
    ["Email", d.email],
    ["Contact number", d.phone || "Not provided"],
    ["Guests", `${plural(d.adults, "adult")}, ${plural(d.children, "child", "children")}`],
    ["Rooms", plural(qty, "room")],
    ["Check-in", fmtDate(d.checkin)],
    ["Check-out", fmtDate(d.checkout)],
    ["Senior / PWD guests", d.discountGuests || "None"],
    ["Special requests", d.requests || "None"],
  ]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`)
    .join("");
  $("#room-breakdown").innerHTML = roomBreakdown(d);
  $("#sum-img").src = room.photo;
  $("#sum-img").alt = room.name;
  $("#sum-name").textContent = d.roomItems ? plural(qty, "selected room") : room.name;
  $("#sum-meta").textContent = d.roomItems
    ? "Your rooms and nightly rates are listed below."
    : `${room.bed} · ${room.size} m² · ${room.guests} guests per room`;
  $("#sum-calc").textContent = "Room subtotal";
  $("#sum-sub").textContent = $("#sum-total").textContent = peso(total);

  let confirming = false;
  $("#confirm").addEventListener("click", async () => {
    if (confirming) return;
    confirming = true;
    try {
      const ok = await confirmDialog({
        title: "Confirm your reservation?",
        message: `${room.name}, ${fmtDate(d.checkin)} to ${fmtDate(d.checkout)} (${plural(n, "night")}), total ${peso(total)}. It stays Pending until the hotel confirms it.`,
        confirmText: "Yes, reserve",
        cancelText: "Go back",
      });
      if (!ok) return;
      // Recheck free rooms and capacity immediately before saving, since bookings may have changed during review.
      const free = selectionFree(d, d.checkin, d.checkout) ? qty : 0;
      if (free < qty) {
        toast(
          free
            ? `Only ${plural(free, "room")} of this type ${free === 1 ? "is" : "are"} still free on those dates. Please edit your details.`
            : "A selected room is no longer available on those dates. Please change your room selection.",
        );
        return;
      }
      if (d.adults + d.children > room.guests * qty || d.adults < qty) {
        toast("Your guests no longer fit these rooms. Please edit your details.");
        return;
      }
      const list = store.get("aurest-bookings", []);
      const id = "B" + String(Math.max(10, ...list.map((b) => Number(b.id.slice(1)) || 0)) + 1).padStart(3, "0");
      list.push({
        id,
        userEmail: user.email,
        guestName: `${d.first} ${d.last}`,
        email: d.email,
        phone: d.phone,
        roomId: room.id,
        roomItems: roomChargeLines(d).map(({ roomId, quantity, name, nightlyRate }) => ({
          roomId,
          quantity,
          name,
          nightlyRate,
        })),
        roomName: room.name,
        checkin: d.checkin,
        checkout: d.checkout,
        guests: d.adults + d.children,
        adults: d.adults,
        children: d.children,
        rooms: qty,
        discountGuests: d.discountGuests || "",
        paymentPlan: $('[name="payment-plan"]:checked').value,
        nightlyRate: room.price, // per room
        policyVersion: 1,
        requests: d.requests || "",
        total,
        status: "Pending",
        created: addDays(0),
      });
      try {
        persist("aurest-bookings", list);
      } catch {
        toast("Could not save your reservation. Please try again.");
        return;
      }
      store.del("aurest-draft");
      store.del("aurest-room-selection");
      location.href = "confirmation.html?id=" + id;
    } finally {
      confirming = false;
    }
  });
  // Preview the selected amount due; choosing a payment plan does not charge the guest.
  function paymentPreview() {
    $("#payment-due").textContent =
      "Amount to transfer: " +
      peso(total * ($('[name="payment-plan"]:checked').value === "full" ? 1 : 0.3)) +
      ". Send to: " +
      hotelInfo.payTo +
      ".";
  }
  // Remember the choice so a refresh does not silently switch it back to the deposit.
  if (d?.paymentPlan === "full") $('[name="payment-plan"][value="full"]').checked = true;
  $$('[name="payment-plan"]').forEach((e) =>
    e.addEventListener("change", () => {
      store.set("aurest-draft", { ...d, paymentPlan: e.value });
      paymentPreview();
    }),
  );
  paymentPreview();
}

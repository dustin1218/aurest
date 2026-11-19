// Keep the existing ledger and review actions available in the reservation workspace.
let selectedReservation = null;
const refundPanel = document.getElementById("panel-refunds");
document.getElementById("panel-payments").append(...refundPanel.children);
refundPanel.remove();

function renderReservationDetail() {
  const panel = document.getElementById("reservation-detail");
  const b = allBookings().find((b) => b.id === selectedReservation);
  panel.hidden = !b;
  if (!b) return;
  const m = moneyFor(b);
  const required = Math.round(m.total * (b.paymentPlan === "full" ? 1 : 0.3) * 100) / 100;
  const missing = confirmationRequirements(b);
  const txRows = transactions().filter((t) => t.bookingId === b.id).map((t) => `<tr><td>${esc(t.kind)}<br>${esc(t.method || "Original payment method")}</td><td>${peso(t.amount)}</td><td>${esc(t.status)}</td><td>${esc(txRef(t))}</td><td>${t.receiptImage ? `<button class="btn-outline" data-receipt="${esc(t.id)}">View receipt</button>` : ""}${t.status === "Submitted" ? `<button class="btn-soft" data-tx="${esc(t.id)}" data-state="Verified">Verify payment</button><button class="btn-danger" data-tx="${esc(t.id)}" data-state="Rejected">Reject</button>` : t.status === "Pending" ? `<button class="btn-soft" data-tx="${esc(t.id)}" data-state="Completed">Record refund sent</button>` : ""}</td></tr>`).join("");
  panel.innerHTML = `<div class="reservation-heading"><div><div class="eyebrow">Reservation ${esc(b.id)}</div><h2>${esc(guestName(b))}</h2><p>${esc(b.userEmail || "Email not provided")} · ${esc(b.phone || "Phone not provided")}</p></div><button class="btn-outline" data-close-booking>Close details</button></div>
    <p><strong>${esc(roomName(b))}</strong><br>${fmtDate(b.checkin)} – ${fmtDate(b.checkout)} · ${b.guests} guests</p>
    <div class="stats"><div class="stat"><span>Booking status</span><b>${esc(b.status)}</b></div><div class="stat"><span>Verified payment / required</span><b>${peso(m.net)} / ${peso(required)}</b></div><div class="stat"><span>Original ID</span><b>${esc(b.identityStatus || "Not checked")}</b></div></div>
    <section class="reservation-section" aria-labelledby="guest-review-heading"><h3 id="guest-review-heading">Guest review</h3><p>Discount: ${esc(b.discountStatus || (b.discountGuests ? "Awaiting original IDs" : "None requested"))} · ${peso(b.discountAmount || 0)}</p><p>${esc(b.discountGuests || "No discount guests listed.")}</p>
    ${b.status !== "Cancelled" ? `<button class="btn-outline" data-review="${esc(b.id)}">Review ID & discount</button>` : ""}
    </section><section class="reservation-section" aria-labelledby="reservation-payments-heading"><h3 id="reservation-payments-heading">Payments & refunds for this reservation</h3><p>${esc(paymentSummary(b))}</p><div class="table-wrap"><table><thead><tr><th>Type / method</th><th>Amount</th><th>Payment status</th><th>Reference</th><th>Action</th></tr></thead><tbody>${txRows || '<tr><td colspan="5">No payments submitted for this reservation yet.</td></tr>'}</tbody></table></div></section>
    <section class="reservation-section" aria-labelledby="manage-reservation-heading"><h3 id="manage-reservation-heading">Manage reservation</h3><p>${b.status === "Cancelled" ? "This reservation is cancelled." : b.status === "Confirmed" ? "This reservation is confirmed." : missing.length ? `Before confirming: ${missing.join("; ")}.` : "Payment and guest review complete. Ready to confirm."}</p>
    <p id="confirmation-notice" class="confirmation-notice" role="alert" tabindex="-1" hidden></p>
    <div class="actions"><label class="field">Booking status<select data-bk="${esc(b.id)}" ${b.status === "Cancelled" ? "disabled" : ""}>${["Pending", "Confirmed", "Cancelled"].map((s) => `<option ${s === b.status ? "selected" : ""}>${s}</option>`).join("")}</select></label>${receiptLink(b)}${b.status !== "Cancelled" ? `<button class="btn-outline" data-admin-reschedule="${esc(b.id)}">Reschedule</button>` : ""}</div></section>`;
}

document.addEventListener("click", (e) => {
  const open = e.target.closest("[data-open-booking]");
  if (open) {
    selectedReservation = open.dataset.openBooking;
    renderReservationDetail();
    const panel = document.getElementById("reservation-detail");
    panel.focus();
    panel.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  if (e.target.closest("[data-close-booking]")) {
    selectedReservation = null;
    renderReservationDetail();
    document.getElementById("booking-search").focus();
  }
});

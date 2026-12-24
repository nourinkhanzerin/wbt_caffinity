// RIDER ASSIGNMENT PART - extracted from the admin click handler.
// This condition belongs inside the existing document click handler.

if (action === "assign-rider") {
    const riderId = Number(document.getElementById("rider-" + id).value);
    if (!riderId) {
        alert("Create an active rider account first.");
        return;
    }
    const orders = getOrders();
    const order = orders.find(function (item) { return item.id === id; });
    if (order) order.riderId = riderId;
    await setOrders(orders);
    renderRiderAssignments();
    alert("Rider assigned to order.");
}

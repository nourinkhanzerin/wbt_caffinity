// RIDER PART - extracted from script.js
// This code uses existing project functions such as getOrders(), setOrders(),
// getTodayDate(), getLocalDate(), money(), makeTable(), and escapeText().

// Display assigned deliveries and delivery history.
function renderRider(user) {
    const orders = getOrders();
    const assigned = orders.filter(function (order) {
        return order.riderId === user.id && (order.status !== "Delivered" || (order.paymentMethod === "Cash on Delivery" && !order.cashCollected));
    });
    const history = orders.filter(function (order) { return order.riderId === user.id && order.status === "Delivered"; });

    if (assigned.length === 0) {
        document.getElementById("riderOrders").innerHTML = "<p>You have no assigned deliveries.</p>";
    } else {
        document.getElementById("riderOrders").innerHTML = '<div class="table-wrap"><table><tr><th>Order</th><th>Customer</th><th>Phone</th><th>Address</th><th>Items</th><th>Status</th><th>Action</th></tr>' +
            assigned.map(function (order) {
                const items = order.items.map(function (item) { return item.name + " x " + item.qty; }).join(", ");
                let action = "";
                if (order.status === "Ready") action = '<button type="button" data-action="rider-status" data-id="' + order.id + '" data-status="Picked Up">Mark Picked Up</button>';
                if (order.status === "Picked Up") action = '<button type="button" data-action="rider-status" data-id="' + order.id + '" data-status="Out for Delivery">Out for Delivery</button>';
                if (order.status === "Out for Delivery") action = '<button type="button" data-action="rider-status" data-id="' + order.id + '" data-status="Delivered">Mark Delivered</button>';
                if (order.status === "Delivered" && order.paymentMethod === "Cash on Delivery" && !order.cashCollected) action = '<button type="button" data-action="cash-collected" data-id="' + order.id + '">Confirm Cash Collected</button>';
                return '<tr><td>' + order.id + '</td><td>' + escapeText(order.customerName) + '</td><td>' + escapeText(order.phone) + '</td><td>' + escapeText(order.address) + ', ' + escapeText(order.area) + '</td><td>' + escapeText(items) + '</td><td>' + escapeText(order.status) + '</td><td>' + action + '</td></tr>';
            }).join("") + '</table></div>';
    }

    const today = getTodayDate();
    const completedToday = history.filter(function (order) { return order.deliveredAt && getLocalDate(order.deliveredAt) === today; });
    const todayTotal = completedToday.reduce(function (sum, order) { return sum + order.total; }, 0);
    document.getElementById("riderHistory").innerHTML = '<p>Completed deliveries today: <strong>' + completedToday.length + '</strong></p>' +
        '<p>Today\'s delivery total: <strong>' + money(todayTotal) + '</strong></p>' +
        '<p>All completed deliveries: <strong>' + history.length + '</strong></p>' +
        (history.length ? makeTable(["Order", "Customer", "Total", "Cash Collected"], history.map(function (order) {
            return [order.id, order.customerName, money(order.total), order.cashCollected ? "Yes" : "Not applicable / not confirmed"];
        })) : "<p>No completed deliveries yet.</p>");
}

// Add these two conditions inside the project's existing document click handler.
// Do not add a second document click handler if the original one is already present.
if (action === "rider-status") {
    const orders = getOrders();
    const order = orders.find(function (item) { return item.id === id; });
    if (order) {
        order.status = button.dataset.status;
        if (order.status === "Delivered") order.deliveredAt = new Date().toISOString();
    }
    await setOrders(orders);
    renderRider(getCurrentUser());
}

if (action === "cash-collected") {
    const orders = getOrders();
    const order = orders.find(function (item) { return item.id === id; });
    if (order) order.cashCollected = true;
    await setOrders(orders);
    renderRider(getCurrentUser());
}

// In startDashboard(user), keep the rider-specific setup lines:
document.getElementById("riderPanel").hidden = user.role !== "rider";
if (user.role === "rider") renderRider(user);

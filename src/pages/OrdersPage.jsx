import useCart from "../hooks/useCart";
import { useMyOrders } from "../hooks/useMyOrders.js";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import OrderActions from "../components/OrderActions.jsx";
import OrderStatus from "../components/OrderStatus.jsx";

function OrdersPage() {
  const { orders, loading, error } = useMyOrders();

  if (loading) return <Loading />;
  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (orders.length === 0) {
    return <p className="muted">You haven't placed any orders yet.</p>;
  }

  return (
    <section>
      <h2 className="section-title">My orders</h2>
      <ul className="cart-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p>
              {order.vendorName} · pickup {order.pickupTime}
            </p>

            <OrderStatus status={order.status} />

            {order.status === "Received" && <OrderActions order={order} />}

            <p>{order.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</p>

            <p>
              Placed{""}
              {order.createdAt
                ? order.createdAt.toDate().toLocaleString("en-MY")
                : "just now"}
            </p>

            <p>Total: RM {order.total.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default OrdersPage;

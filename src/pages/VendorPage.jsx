import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { useAuth } from "../hooks/useAuth.js";

function VendorPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [sortBy, setSortBy] = useLocalStorage(
    user ? "ce-sort-" + user.uid : "ce-sort-guest",
    "default",
  );

  const { vendor, menu, loading, error } = useVendor(id, sortBy);

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );

  if (!vendor)
    return (
      <p>
        {" "}
        Vendor not found <Link to="/">Back to vendors</Link>{" "}
      </p>
    );

  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }));

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>

      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>

      <label htmlFor="sort">Sort by </label>
      <select
        id="sort"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="popularity">Most Popular</option>
      </select>

      <MenuList items={items} />
    </section>
  );
}

export default VendorPage;

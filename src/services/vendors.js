import {
  collection,
  doc,
  onSnapshot,
  writeBatch,
  query,
  orderBy,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase.js";

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }));

// Every subscribe function returns an unsubscribe function for useEffect cleanup.
export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", true));
  return onSnapshot(q, (s) => onData(list(s)), onError);
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, "vendors", vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  );
}

export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, "vendors"), where("ownerUid", "==", uid));

  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError);
}

// Subscribe to vendors waiting for admin approval.
export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", false));

  return onSnapshot(q, (s) => onData(list(s)), onError);
}

// Menus are a subcollection: vendors/{vendorId}/menu/{itemId}
export function subscribeToMenu(vendorId, onData, onError, sortBy = "default") {
  const menuRef = collection(db, "vendors", vendorId, "menu");

  let menuQuery = menuRef;

  if (sortBy === "price-asc") {
    menuQuery = query(menuRef, orderBy("price", "asc"));
  } else if (sortBy === "price-desc") {
    menuQuery = query(menuRef, orderBy("price", "desc"));
  } else if (sortBy === "popularity") {
    menuQuery = query(menuRef, orderBy("popularity", "desc"));
  }

  // TODO 1: copy subscribeToVendors, but listen to collection(db, 'vendors',vendorId, 'menu')
  // Hint: map each doc to ({ id: d.id, vendorId, ...d.data() }) so the cart knows the vendor.
  return onSnapshot(
    menuQuery,
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
        })),
      ),
    onError,
  );
}

// One-off: copy public/api/vendors.json into Firestore. A batch writes all or nothing.

export async function seedDemoData(vendors) {
  const batch = writeBatch(db);
  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, "vendors", id), {
      ...vendor,
      approved: true,
      ownerUid: null,
    });
    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, "vendors", id, "menu", itemId), item);
    }
  }
  await batch.commit();
}
export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, "vendors"), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  });
}

// Admin approves a vendor and changes the owner's role.
export async function approveVendor(vendor) {
  const batch = writeBatch(db);

  batch.update(doc(db, "vendors", vendor.id), {
    approved: true,
  });

  batch.update(doc(db, "users", vendor.ownerUid), {
    role: "vendor",
  });

  await batch.commit();
}

// Vendor opens or closes their stall.
export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, "vendors", vendorId), { isOpen });

// Vendor adds a menu item.
export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, "vendors", vendorId, "menu"));

  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  });
}

// Vendor updates menu item availability.
export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, "vendors", vendorId, "menu", itemId), { available });

// Vendor deletes a menu item.
export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, "vendors", vendorId, "menu", itemId));

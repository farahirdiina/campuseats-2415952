import { useEffect, useState } from "react";

function readValue(key, initialValue) {
  if (!key) return initialValue;

  try {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  } catch (err) {
    console.error(`Could not read "${key}":`, err);
    return initialValue;
  }
}

export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => ({
    key,
    value: readValue(key, initialValue),
  }));

  // Load the correct value when the user changes.
  useEffect(() => {
    setStored({
      key,
      value: readValue(key, initialValue),
    });
  }, [key]);

  // Save changes for logged-in users only.
  useEffect(() => {
    if (!key || stored.key !== key) return;

    try {
      localStorage.setItem(key, JSON.stringify(stored.value));
    } catch (err) {
      console.error(`Could not save "${key}":`, err);
    }
  }, [key, stored]);

  function setValue(newValue) {
    setStored((previous) => {
      const current =
        previous.key === key ? previous.value : readValue(key, initialValue);

      return {
        key,
        value: typeof newValue === "function" ? newValue(current) : newValue,
      };
    });
  }

  const value =
    stored.key === key ? stored.value : readValue(key, initialValue);

  return [value, setValue];
}

export default useLocalStorage;

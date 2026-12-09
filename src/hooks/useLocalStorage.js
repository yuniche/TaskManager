import { useEffect, useState } from "react";

export function useLocalStorage(key, init, deserialize = []) {
  const [item, setItem] = useState(() => {
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (deserialize.length === 0) return parsed;
      return parsed.map((task) => ({
        ...task,
        ...Object.fromEntries(
          deserialize.map((field) => [field, new Date(task[field])]),
        ),
      }));
    }

    return init;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(item));
  }, [key, item]);
  return [item, setItem];
}

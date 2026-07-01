import { useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => localStorage.getItem(key) ?? initialValue);

  function set(next) {
    setValue(next);
    localStorage.setItem(key, next);
  }

  return [value, set];
}

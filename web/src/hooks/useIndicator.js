import { useLayoutEffect, useRef } from "react";

export function useIndicator(activeKey, axis) {
  const indicatorRef = useRef(null);
  const itemRefs = useRef({});

  function registerItem(key) {
    return (el) => {
      if (el) itemRefs.current[key] = el;
    };
  }

  useLayoutEffect(() => {
    function update() {
      const el = itemRefs.current[activeKey];
      const indicator = indicatorRef.current;
      if (!el || !indicator) return;

      if (axis === "x") {
        indicator.style.width = `${el.offsetWidth}px`;
        indicator.style.transform = `translateX(${el.offsetLeft - 3}px)`;
      } else {
        indicator.style.height = `${el.offsetHeight}px`;
        indicator.style.transform = `translateY(${el.offsetTop}px)`;
      }
    }

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeKey, axis]);

  return { indicatorRef, registerItem };
}

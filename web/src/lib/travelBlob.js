export function travelBlob(fromEl, toEl, onDone) {
  if (!fromEl || !toEl) {
    onDone();
    return;
  }

  const fromRect = fromEl.getBoundingClientRect();
  const toRect = toEl.getBoundingClientRect();

  const blob = document.createElement("div");
  blob.className = "text-blob";
  blob.style.left = `${fromRect.left + fromRect.width / 2}px`;
  blob.style.top = `${fromRect.top + fromRect.height / 2}px`;
  document.body.appendChild(blob);

  const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
  const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);

  requestAnimationFrame(() => {
    blob.style.transform = `translate(${dx}px, ${dy}px) scale(0.3)`;
    blob.style.opacity = "0.2";
  });

  blob.addEventListener(
    "transitionend",
    () => {
      blob.remove();
      onDone();
    },
    { once: true },
  );
}

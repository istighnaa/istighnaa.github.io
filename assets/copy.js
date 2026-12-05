// Copy buttons: tap to copy the email, because "mailto" links fail on devices with no mail app set up.
function copyOld(text) {  // backup for browsers that block the clipboard API
  const t = document.createElement("textarea");
  t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
  document.body.appendChild(t); t.select();
  const ok = document.execCommand("copy"); t.remove(); return ok;
}
document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
  let ok = false;
  try { await navigator.clipboard.writeText(b.dataset.copy); ok = true; } catch { ok = copyOld(b.dataset.copy); }
  if (!ok) return;
  const was = b.textContent; b.textContent = b.dataset.done;
  setTimeout(() => (b.textContent = was), 2000);
}));

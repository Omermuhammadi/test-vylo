export type ContactIntent = "general" | "book-call";

export function openContactOverlay(intent: ContactIntent = "general") {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("open-contact-overlay", { detail: { intent } })
  );
}

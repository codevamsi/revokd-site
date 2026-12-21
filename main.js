const buttons = document.querySelectorAll("[data-copy]");

for (const button of buttons) {
  const original = button.textContent.trim();
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.getAttribute("data-copy"));
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = original;
      }, 1400);
    } catch {
      button.textContent = original;
    }
  });
}

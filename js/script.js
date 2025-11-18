document.addEventListener("DOMContentLoaded", () => {
  const d = document;
  const $showBtn = d.querySelector(".view-modal"),
    $popUp = d.querySelector(".popup"),
    $closeBtn = $popUp.querySelector(".close"),
    $field = d.querySelector(".field"),
    $input = d.querySelector("input"),
    $copyBtn = d.getElementById("copy-btn"),
    $toast = d.querySelector(".toast");

  let originalText = $copyBtn.innerText,
    toastTime = 0;

  function openModal() {
    $popUp.classList.add("show");
  }

  function closeModal() {
    $popUp.classList.remove("show");
    clearTimeout(toastTime);

    setTimeout(() => {
      $field.classList.remove("active");
      $copyBtn.innerText = originalText;
      $toast.classList.remove("inner", "outer");
    }, 300);
  }

  $showBtn.addEventListener("click", openModal);
  $closeBtn.addEventListener("click", closeModal);

  $copyBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText($input.value);

    $toast.classList.add("inner");
    toastTime = setTimeout(() => {
      $toast.classList.remove("inner");
      $toast.classList.add("outer");
    }, 1200);

    $field.classList.add("active");
    $copyBtn.innerText = "Copied!";
  });

  d.addEventListener("click", (e) => {
    if (!$popUp.contains(e.target) && e.target !== $showBtn) {
      $popUp.classList.add("pop");
    }
  });

  $popUp.addEventListener("animationend", () => {
    $popUp.classList.remove("pop");
  });

  d.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });
});

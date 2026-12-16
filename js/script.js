const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", function (e) { e.preventDefault(); alert("تم إرسال طلبك بنجاح، شكراً لك."); });
}

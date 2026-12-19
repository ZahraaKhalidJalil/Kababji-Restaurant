const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", function (e) { e.preventDefault(); alert("تم إرسال طلبك بنجاح، شكراً لك."); });
}

document.querySelectorAll(".order-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    alert("تم إضافة طلبك: " + btn.dataset.name + "\nسنتواصل معك قريباً.");
  });
});

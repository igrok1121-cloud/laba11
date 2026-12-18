var form = document.getElementById("contact-form");
var fields = form.querySelectorAll("input, textarea");

for (var i = 0; i < fields.length; i++) {
  fields[i].addEventListener("invalid", function () {
    if (this.validity.valueMissing) {
      this.setCustomValidity("Будь ласка, заповніть це поле.");
    } else if (this.validity.typeMismatch) {
      this.setCustomValidity("Введіть правильну адресу, наприклад: name@example.com");
    } else {
      this.setCustomValidity("Перевірте, будь ласка, введені дані.");
    }
  });

  fields[i].addEventListener("input", function () {
    this.setCustomValidity("");
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Дякуємо! Повідомлення відправлено.");
  form.reset();
});

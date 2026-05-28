function typeWriter(elementId, text, speed = 40) {
  const element = document.getElementById(elementId);
  let i = 0;

  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

window.onload = function () {
  typeWriter(
    "contactTyping",
    "Have a project in mind or want to say hello? I’d love to hear from you.",
    40
  );
};

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Message sent successfully!");
  form.reset();
});
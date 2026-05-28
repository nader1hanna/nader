function typeWriter(elementId, text, speed = 35) {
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

function startCounters() {
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-target"));
    let count = 0;
    const speed = 40;

    const updateCounter = () => {
      if (count < target) {
        count++;
        counter.innerText = count;
        setTimeout(updateCounter, speed);
      } else {
        counter.innerText = target;
      }
    };

    updateCounter();
  });
}

function startSkillBars() {
  const bars = document.querySelectorAll(".bar span");

  bars.forEach(bar => {
    const width = bar.getAttribute("data-width");
    setTimeout(() => {
      bar.style.width = width;
    }, 500);
  });
}

window.onload = function () {
  typeWriter(
    "aboutTyping",
    "I'm a passionate UI/UX Designer and Visual Artist who loves creating clean, modern and meaningful digital experiences. I believe that good design is not just about how it looks, but about how it works and how it makes people feel.",
    35
  );

  startCounters();
  startSkillBars();
};
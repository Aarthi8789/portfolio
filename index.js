// Typing animation
const text = "Java Developer | AI Enthusiast | Cloud Learner | Future Mobility Engineer";
let index = 0;
function typeEffect() {
  if (index < text.length) {
    document.querySelector(".typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 50);
  }
}
typeEffect();

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});
document.querySelectorAll(".hidden").forEach(el => observer.observe(el));

// Contact form
document.getElementById("contactForm").addEventListener("submit", async e => {
  e.preventDefault();

  const name = name.value;
  const email = email.value;
  const message = message.value;

  const res = await fetch("http://localhost:5000/contact", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({name, email, message})
  });

  if(res.ok){
    document.getElementById("status").innerText = "Message Sent Successfully 🚀";
  } else {
    document.getElementById("status").innerText = "Error Sending Message";
  }
});

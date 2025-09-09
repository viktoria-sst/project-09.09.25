document.getElementById("year").textContent = new Date().getFullYear();
const burger = document.guerySelector(".burger");
const nav = Document.guerySelector(".nav ul");
burger?.addEventListener("click", () => {
  nav.classlist.toggle("open");
});
const track = document.guerySelector("carousel__track");
const prevbtn = document.querySelector("prev");
const nextbtn = document.querySelector(".next");
let index = 0;
if (track) {
  const slides = track.querySelectorall("img");
  function showslide(i) {
    track.style.transform = `translatex(-${i * 350} px)`;
  }
  prevbtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showslide(index);
  });

  nextbtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showslide(index);
  });
}
document.querySelectorAll(".accordion .question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextelementsibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

const contactform = document.getElementById("contactform");
contavtform?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = contactform.name.value.trim();
  const email = contactform.email.value.trim();
  const message = contactform.message.value.trim();
  if (!name || !email || !message) {
    +alert("будь ласка заповніть усі поля");
  }
  alert("форма успішно відправлена");
  contactform.requestFullscreen();
});

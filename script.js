const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  navbar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });
}

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const bookingForm = document.getElementById("bookingForm");

function getLocalDateString(date = new Date()) {
  const offsetDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return offsetDate.toISOString().slice(0, 10);
}

if (checkin && checkout) {
  const today = getLocalDateString();
  checkin.min = today;
  checkout.min = today;

  checkin.addEventListener("change", () => {
    checkout.min = checkin.value || today;
    if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
  });
}

if (bookingForm && checkin && checkout) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!checkin.value || !checkout.value || checkout.value <= checkin.value) {
      alert("Please choose a check-out date later than your check-in date.");
      return;
    }
    const name = document.getElementById("fullName")?.value || "Guest";
    alert(
      `Thank you, ${name}. Your demo enquiry has been checked. ` +
      "This form is not connected to a real booking system yet."
    );
    bookingForm.reset();
    const today = getLocalDateString();
    checkin.min = today;
    checkout.min = today;
  });
}


const firebaseConfig = {
  apiKey: "AIzaSyBCGaIHTKz6CzTapx0s166d6LFQCXE9Pio",
  authDomain: "careplus-clinic.firebaseapp.com",
  databaseURL: "https://careplus-clinic-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "careplus-clinic",
  storageBucket: "careplus-clinic.appspot.com",
  messagingSenderId: "553426788427",
  appId: "1:553426788427:web:cb7e5022794a87e1b2a7a3",
};

//  Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const database = firebase.database();

//  Appointment Form
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const department = document.getElementById("department").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value;

    database.ref("appointments").push({
      name,
      email,
      phone,
      department,
      date,
      message,
      timestamp: new Date().toISOString(),
    });

    alert("Appointment submitted successfully!");
    appointmentForm.reset();
  });
}

//  Contact Form
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    database.ref("contacts").push({
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
    });

    alert(" Message sent successfully!");
    contactForm.reset();
  });
}

//  Navbar toggle
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}



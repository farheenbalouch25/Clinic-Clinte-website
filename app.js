// ✅ Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBCGaIHTKz6CzTapx0s166d6LFQCXE9Pio",
  authDomain: "careplus-clinic.firebaseapp.com",
  databaseURL: "https://careplus-clinic-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "careplus-clinic",
  storageBucket: "careplus-clinic.appspot.com",
  messagingSenderId: "571839539981",
  appId: "1:571839539981:web:c4c9e3ce21d0405a8b9e44"
};

// ✅ Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.database();


// ✅ 1. Handle Appointment Form (if exists)
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value.trim();
    const doctor = document.getElementById("doctor").value.trim();
    const date = document.getElementById("date").value.trim();

    if (!name || !email || !department || !doctor || !date) {
      alert("⚠️ Please fill all fields before submitting!");
      return;
    }

    db.ref("appointments").push({
      name, email, department, doctor, date,
      timestamp: new Date().toISOString()
    })
    .then(() => {
      alert("✅ Appointment booked successfully!");
      appointmentForm.reset();
    })   
    .catch(error => {
      console.error("❌ Error saving appointment:", error);
      alert("Something went wrong. Please try again.");
    });
  });
} 


// ✅ 2. Handle Contact Form (if exists)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
      alert("⚠️ Please fill all fields before submitting!");
      return;   
    }

    db.ref("contacts").push({
      name, email, message,
      timestamp: new Date().toISOString()
    })
    .then(() => {
      alert("✅ Message sent successfully!");
      contactForm.reset();
    })
    .catch(error => {
      console.error("❌ Error saving contact:", error);
      alert("Something went wrong. Please try again.");
    });
  });
}

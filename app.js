// Toggle mobile menu
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");   

  // This is a JavaScript DOM method that lets you select elements from your HTML — similar to CSS selectors.
}

// Validate appointment form
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const department = document.getElementById("department").value;
  const date = document.getElementById("date").value;

  if (!name || !email || !phone || !department || !date) {
    alert("Please fill out all required fields!");
    return false;
  }

  // Basic email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Invalid email format!");
    return false;
  }

  // Basic phone validation
  const phonePattern = /^03[0-9]{2}-[0-9]{7}$/;
  if (!phone.match(phonePattern)) {
    alert("Invalid phone number! Use format 03XX-XXXXXXX");
    return false;
  }

  alert(`✅ Appointment submitted successfully!\n\nThank you, ${name}. We’ll contact you soon.`);
  document.getElementById("appointmentForm").reset();
  return false; // Prevent actual form submission (for demo)
}



// Validate contact form
function validateContact() {
  const name = document.getElementById("contactName").value.trim();
    
  //trim() ek string method hai jo kisi text (string) ke starting aur ending spaces ko remove (delete) kar deta hai.
// It doesn’t change the original string — it returns a new cleaned string. 


  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  if (!name || !email || !message) {
    alert("⚠️ Please fill out all fields before submitting!");
    return false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Invalid email format!");
    return false;
  }

  alert(`📩 Thank you, ${name}! Your message has been sent successfully.`);
  document.getElementById("contactForm").reset();
  return false; // Prevent actual form submission (for demo)
}
n
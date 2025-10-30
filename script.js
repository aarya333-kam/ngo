// Simple Login
function loginUser() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "user" && pass === "1234") {
    localStorage.setItem("loggedIn", true);
    window.location.href = "das.html";
  } else {
    document.getElementById("error-message").innerText = "Invalid credentials! Try user: user, pass: 1234";
  }
  return false; // prevent form refresh
}

// Logout
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

// Redirect to Donation Page with NGO Name
function goToDonation(ngoName) {
  localStorage.setItem("selectedNGO", ngoName);
  window.location.href = "donate.html";
}

// On Donate Page, show NGO name
window.onload = function () {
  if (document.getElementById("ngoName")) {
    let ngo = localStorage.getItem("selectedNGO");
    if (ngo) document.getElementById("ngoName").innerText = ngo + " - Donation Form";
  }
};

// Submit Donation
function submitDonation() {
  alert("Donation submitted successfully! Thank you for your contribution ❤️");
  window.location.href = "dashboard.html";
  return false; // prevent page refresh
}

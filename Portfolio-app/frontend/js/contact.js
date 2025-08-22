document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  try {
    const response = await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message })
    });

    const result = await response.json();
    alert(result.success || result.error);
    document.getElementById("contactForm").reset();
  } catch (err) {
    console.error("Error:", err);
    alert("Something went wrong. Please try again later.");
  }
});

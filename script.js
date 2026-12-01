
const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const formData = new FormData(contactForm);

  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const phone = formData.get("phone").trim();
  const company = formData.get("company").trim();
  const service = formData.get("service");
  const budget = formData.get("budget");
  const message = formData.get("message").trim();

  const whatsappNumber = "2340000000000";

  const whatsappMessage = `
NEW PROJECT ENQUIRY
-------------------------

Name: ${name}
Email: ${email}
Phone: ${phone}
Company: ${company || "Not provided"}

Service: ${service}
Budget: ${budget || "Not specified"}

Project Description:
${message}
  `;

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  formStatus.textContent = "Opening WhatsApp...";
  formStatus.style.color = "#35B8F5";

  submitBtn.disabled = true;

  window.open(whatsappURL, "_blank");

  submitBtn.disabled = false;
  formStatus.textContent = "Your enquiry is ready to send on WhatsApp.";
  contactForm.reset();
});
  
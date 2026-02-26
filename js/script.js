// Modal Elements
const modal = document.getElementById("booking-modal");
const modalOverlay = document.getElementById("booking-modal-overlay");
const modalPlanName = document.getElementById("modal-plan");
const modalNameInput = document.getElementById("modal-name");
const modalEmailInput = document.getElementById("modal-email");
const modalPhoneInput = document.getElementById("modal-phone");
const confirmBtn = document.getElementById("confirm-booking");
const closeBtn = document.getElementById("close-modal");
const joinButtons = document.querySelectorAll(".join-btn");
const bookingForm = document.getElementById("booking-form");
const successMessage = document.getElementById("booking-success");

let selectedPlan = "";

// Show Modal
function showModal(planName) {
    selectedPlan = planName;
    modalPlanName.textContent = planName;
    modal.classList.add("active");
    modalOverlay.classList.add("active");
    bookingForm.style.display = "block";
    successMessage.classList.remove("show");
    successMessage.style.display = "none";
    modalNameInput.value = "";
    modalEmailInput.value = "";
    modalPhoneInput.value = "";
    modalNameInput.focus();
}

// Hide Modal
function hideModal() {
    modal.classList.remove("active");
    modalOverlay.classList.remove("active");
    bookingForm.reset();
    bookingForm.style.display = "block";
    successMessage.classList.remove("show");
    successMessage.style.display = "none";
    confirmBtn.disabled = false;
    confirmBtn.textContent = "Confirm Booking";
}

// Validate Email
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Close modal on close button click
closeBtn.addEventListener("click", hideModal);

// Close modal on overlay click
modalOverlay.addEventListener("click", hideModal);

// Handle pricing button clicks
joinButtons.forEach(button => {
    button.addEventListener("click", function () {
        const planName = this.getAttribute("data-plan");
        showModal(planName);
    });
});

// Handle booking confirmation
confirmBtn.addEventListener("click", function () {
    const user_name = modalNameInput.value.trim();
    const user_email = modalEmailInput.value.trim();
    const user_phone = modalPhoneInput.value.trim();

    // Validation
    if (!user_name) {
        return;
    }
    if (!user_email) {
        return;
    }
    if (!isValidEmail(user_email)) {
        return;
    }
    if (!user_phone) {
        return;
    }

    // Prepare email template parameters
    const templateParams = {
        user_name: user_name,
        user_email: user_email,
        user_phone: user_phone,
        user_plan: selectedPlan,
        message: "Membership booking from website",
        time: new Date().toLocaleString()
    };

    // Send email via EmailJS
    confirmBtn.disabled = true;
    confirmBtn.textContent = "Sending...";

emailjs.send("service_qw556g7", "template_5tk2gnv", templateParams)
.then(function(response) {

    confirmBtn.disabled = false;
    confirmBtn.textContent = "Sent ✓";
    confirmBtn.style.background = "#28a745";

    const modal = document.querySelector(".booking-modal");
    const overlay = document.querySelector(".modal-overlay");

    setTimeout(() => {

        // Hide modal forcibly
        modal.style.display = "none";
        overlay.style.display = "none";

        // Reset modal state
        bookingForm.reset();
        confirmBtn.textContent = "Confirm";
        confirmBtn.style.background = "";
        confirmBtn.disabled = false;

        // Restore modal for next open
        modal.style.display = "";
        overlay.style.display = "";

    }, 1500);

})
.catch(function(error) {

    confirmBtn.disabled = false;
    confirmBtn.textContent = "Confirm";

    const successBox = document.getElementById("booking-success");
    successBox.style.display = "block";
    successBox.style.background = "#7a1c1c";
    successBox.innerText = "Error sending booking request. Please try again.";

});
});

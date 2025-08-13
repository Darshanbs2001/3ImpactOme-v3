// Modal Functions
function openModal(id) {
  document.getElementById(id).style.display = 'flex';
}

function closeModal(id) {
  document.getElementById(id).style.display = 'none';
}

// Close modal on outside click
window.onclick = function (event) {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = 'none';
  }
};


// Donation Form Feedback
document.querySelector('.donation-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for your support! Please complete the UPI payment.');
});

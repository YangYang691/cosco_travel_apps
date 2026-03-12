// role based view for approval & review button in navigation bar
const userRole = localStorage.getItem('role'); // e.g., "admin", "user", etc.
console.log('User role from localStorage:', userRole);

if (userRole === "admin") {
  document.getElementById("approval-link").style.display = "inline";
}

//Application form From Date and To Date validation and Auto calculate total travel days
const fromDateInput = document.getElementById("fromDate");
const toDateInput = document.getElementById("toDate");
const daysInput = document.getElementById("daysOfTravel");

function calculateDays() {
  const fromDate = new Date(fromDateInput.value);
  const toDate = new Date(toDateInput.value);

  if (toDate < fromDate) {
    alert("To Date cannot be earlier than From Date.");
    toDateInput.value = "";
    daysInput.value = "";
    return;
  }

  if (fromDateInput.value && toDateInput.value) {
    const timeDiff = toDate.getTime() - fromDate.getTime();
    const dayDiff = timeDiff / (1000 * 3600 * 24) + 1; // +1 to include both start and end date
    daysInput.value = dayDiff;
  }
}

// Mobile view Menu Toggle
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuToggle || !navLinks) {
    console.warn("Navbar toggle or navLinks not found");
    return;
  }

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
});

//dummy notifications
const notifications = [
  {
    type: "info",
    message: "You have a new application to review.",
    time: "5 minutes ago",
    unread: true
  },
  {
    type: "success",
    message: "Your last submission was approved.",
    time: "Yesterday",
    unread: false
  },
  {
    type: "warning",
    message: "Reminder: Submit travel request by Friday.",
    time: "2 days ago",
    unread: false
  }
];

const notificationList = document.getElementById("notificationList");

notifications.forEach(notification => {
  const item = document.createElement("div");
  item.classList.add("notification-item");
  if (notification.unread) item.classList.add("unread");

  // Set icon based on type
  let iconClass = "fa-info-circle";
  if (notification.type === "success") iconClass = "fa-check-circle";
  if (notification.type === "warning") iconClass = "fa-exclamation-triangle";

  item.innerHTML = `
    <i class="fa ${iconClass} icon"></i>
    <div class="notification-content">
      <p class="notification-text">${notification.message}</p>
      <span class="notification-time">${notification.time}</span>
    </div>
  `;

  notificationList.appendChild(item);
});

//Approve and Reject Button
document.querySelector('.approve-btn')?.addEventListener('click', () => {
  alert('Application Approved!');
});

document.querySelector('.reject-btn')?.addEventListener('click', () => {
  alert('Application Rejected!');
});

//Toggle Application card (approval.html)
function toggleDetails(headerElement) {
  const details = headerElement.nextElementSibling;
  details.classList.toggle('hidden');
}

//Script for the card expand (approval.html)
document.querySelectorAll('.application-summary-card').forEach(card => {
  const details = card;
  const summary = details.querySelector('summary');

  summary.addEventListener('click', function (e) {
    e.preventDefault();

    if (details.hasAttribute('open')) {
      details.style.height = details.scrollHeight + 'px';
      requestAnimationFrame(() => {
        details.style.height = summary.offsetHeight + 'px';
        details.removeAttribute('open');
      });
    } else {
      details.setAttribute('open', '');
      const fullHeight = details.scrollHeight + 'px';
      details.style.height = summary.offsetHeight + 'px';
      requestAnimationFrame(() => {
        details.style.height = fullHeight;
      });
    }

    details.addEventListener('transitionend', () => {
      details.style.height = '';
    }, { once: true });
  });
});
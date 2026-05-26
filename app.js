/*
 * NexaWeb Premium Application Logic
 * Project: Alwan Restaurant Landing Page - Ajman
 * Features: Mobile Menu, Scroll Animations, Dynamic Category Filter, 
 *           Weekend Booking Validator, and Receipt Ticket Generator.
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // =========================================================================
  // 1. Header Scroll Effect & Active Nav Link Highlighter
  // =========================================================================
  const header = document.getElementById('mainHeader');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check on load

  // =========================================================================
  // 2. Mobile Hamburger Navigation
  // =========================================================================
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinksList = navLinks.querySelectorAll('a');

  const toggleMobileMenu = () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  };

  navToggle.addEventListener('click', toggleMobileMenu);

  // Close menu when link is clicked
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // Close menu when clicked outside
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      toggleMobileMenu();
    }
  });

  // =========================================================================
  // 3. Dynamic Menu Category Filter
  // =========================================================================
  const tabBtns = document.querySelectorAll('#menuTabs .tab-btn');
  const menuItems = document.querySelectorAll('#menuGrid .menu-item');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      // Filter animation
      menuItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95) translateY(10px)';
        
        setTimeout(() => {
          const itemCategory = item.getAttribute('data-category');
          if (category === 'all' || itemCategory === category) {
            item.style.display = 'flex';
            // Trigger transition layout reflow
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1) translateY(0)';
            }, 50);
          } else {
            item.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  // =========================================================================
  // 4. Reservation Date Restrictions (Minimum = Today)
  // =========================================================================
  const bookingDateInput = document.getElementById('bookingDate');
  const today = new Date();
  
  // Format as YYYY-MM-DD in UAE local time
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const minDateString = `${yyyy}-${mm}-${dd}`;
  
  bookingDateInput.min = minDateString;

  // =========================================================================
  // 5. Reservation Form Validation & Weekend Feasts Custom Notification
  // =========================================================================
  const reservationForm = document.getElementById('reservationForm');
  const bookingFormContainer = document.getElementById('bookingFormContainer');
  const bookingSuccessContainer = document.getElementById('bookingSuccessContainer');

  // Input Fields
  const inputName = document.getElementById('bookingName');
  const inputPhone = document.getElementById('bookingPhone');
  const inputGuests = document.getElementById('bookingGuests');
  const inputDate = document.getElementById('bookingDate');
  const inputTime = document.getElementById('bookingTime');
  const inputSeating = document.getElementById('bookingSeating');
  const inputRequests = document.getElementById('bookingRequests');

  // Error Message Elements
  const errorName = document.getElementById('errorName');
  const errorPhone = document.getElementById('errorPhone');
  const errorGuests = document.getElementById('errorGuests');
  const errorDate = document.getElementById('errorDate');
  const errorTime = document.getElementById('errorTime');

  // Helper validation methods
  const validateName = (name) => {
    return name.trim().length >= 3;
  };

  // Validates common UAE formats like: +971 50 123 4567, 0501234567, 00971561234567, etc.
  const validateUAEPhone = (phone) => {
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    const uaeRegex = /^(?:\+971|00971|0)?(?:5[024568]|2|3|4|6|7|9)\d{7}$/;
    return uaeRegex.test(cleanPhone);
  };

  const validateDate = (dateVal) => {
    if (!dateVal) return false;
    const selectedDate = new Date(dateVal);
    const currentDate = new Date();
    // Reset hours to compare dates accurately
    selectedDate.setHours(0, 0, 0, 0);
    currentDate.setHours(0, 0, 0, 0);
    return selectedDate >= currentDate;
  };

  // Live input formatting / cleaning on typing
  inputPhone.addEventListener('input', (e) => {
    const input = e.target.value;
    // Allow digits, spaces, plus sign, parentheses, and dashes
    e.target.value = input.replace(/[^\d\s\+\-\(\)]/g, '');
  });

  // Submit Reservation Handler
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // 1. Name Check
    if (!validateName(inputName.value)) {
      inputName.classList.add('invalid');
      errorName.style.display = 'block';
      isValid = false;
    } else {
      inputName.classList.remove('invalid');
      errorName.style.display = 'none';
    }

    // 2. UAE Phone Check
    if (!validateUAEPhone(inputPhone.value)) {
      inputPhone.classList.add('invalid');
      errorPhone.style.display = 'block';
      isValid = false;
    } else {
      inputPhone.classList.remove('invalid');
      errorPhone.style.display = 'none';
    }

    // 3. Guests Check
    if (!inputGuests.value) {
      inputGuests.classList.add('invalid');
      errorGuests.style.display = 'block';
      isValid = false;
    } else {
      inputGuests.classList.remove('invalid');
      errorGuests.style.display = 'none';
    }

    // 4. Date Check
    if (!validateDate(inputDate.value)) {
      inputDate.classList.add('invalid');
      errorDate.style.display = 'block';
      isValid = false;
    } else {
      inputDate.classList.remove('invalid');
      errorDate.style.display = 'none';
    }

    // 5. Time Check
    if (!inputTime.value) {
      inputTime.classList.add('invalid');
      errorTime.style.display = 'block';
      isValid = false;
    } else {
      inputTime.classList.remove('invalid');
      errorTime.style.display = 'none';
    }

    if (isValid) {
      // Generate Ticket Receipt Details
      const reservationId = 'ALW-' + Math.floor(10000 + Math.random() * 90000);
      const guestText = inputGuests.value === '8+' ? '8+ Guests (Family Table)' : `${inputGuests.value} Guests`;
      
      // Determine selected Seating string
      const seatingOption = inputSeating.options[inputSeating.selectedIndex].text;
      const finalSeating = seatingOption === 'No Preference' ? 'General Seating' : seatingOption;
      
      // Check if Selected Date is a Weekend (Friday: 5, Saturday: 6, Sunday: 0)
      const bookingDateObj = new Date(inputDate.value);
      const dayOfWeek = bookingDateObj.getDay();
      const isWeekend = (dayOfWeek === 5 || dayOfWeek === 6 || dayOfWeek === 0);
      
      const formattedDate = bookingDateObj.toLocaleDateString('en-US', {
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric'
      });

      // Update success ticket values
      document.getElementById('ticketId').innerText = reservationId;
      document.getElementById('ticketName').innerText = inputName.value.trim();
      document.getElementById('ticketDateTime').innerText = `${formattedDate} @ ${inputTime.value}`;
      document.getElementById('ticketGuests').innerText = `${guestText} - ${finalSeating}`;
      document.getElementById('ticketPhone').innerText = inputPhone.value.trim();

      // Show Weekend highlights in confirmation description if booked on weekend
      const ticketDesc = bookingSuccessContainer.querySelector('.ticket-desc');
      if (isWeekend) {
        ticketDesc.innerHTML = `🌟 <strong>Weekend Royal Dine-in Feast Confirmed!</strong><br>A premium table has been reserved for your family. Welcome drinks will be served. Please present this ticket.`;
      } else {
        ticketDesc.innerHTML = `Your premium dining table reservation is confirmed. Please show this ticket upon arrival at the restaurant.`;
      }

      // Smooth switch transition
      bookingFormContainer.style.display = 'none';
      bookingSuccessContainer.style.display = 'flex';
      
      // Scroll to reservation top smoothly
      document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Reset booking form button
  const resetBookingBtn = document.getElementById('resetBookingBtn');
  resetBookingBtn.addEventListener('click', () => {
    reservationForm.reset();
    bookingFormContainer.style.display = 'block';
    bookingSuccessContainer.style.display = 'none';
    
    // Clear validation styling
    const formControls = reservationForm.querySelectorAll('.form-input, .form-select');
    formControls.forEach(control => control.classList.remove('invalid'));
    
    const errors = reservationForm.querySelectorAll('.error-msg');
    errors.forEach(err => err.style.display = 'none');
  });

  // =========================================================================
  // 6. Google Maps Redirect Interaction
  // =========================================================================
  const mapBox = document.getElementById('mapLocationBox');
  mapBox.addEventListener('click', () => {
    // Alwan Restaurant Sheikh Khalifa Bin Zayed St, Al Bustan, Ajman Google Map Search Link
    const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Sheikh+Khalifa+Bin+Zayed+St+Al+Bustan+Ajman';
    window.open(mapUrl, '_blank');
  });

  // =========================================================================
  // 7. Scroll-Driven Reveal Animations (Intersection Observer)
  // =========================================================================
  const revealSections = document.querySelectorAll('.reveal-section');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target); // Stop observing once revealed
      }
    });
  }, {
    root: null,
    threshold: 0.1, // Trigger when 10% of element is visible
    rootMargin: '0px 0px -40px 0px'
  });

  revealSections.forEach(section => {
    revealObserver.observe(section);
  });

});

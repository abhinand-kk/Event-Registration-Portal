$(document).ready(function () {
    let eventsData = [];
    let registrationsData = [];

    const initialRegistrations = [
        { "id": 101, "eventId": 1, "name": "Arjun ", "email": "arjun@example.com" },
        { "id": 102, "eventId": 1, "name": "Priya", "email": "priya@example.com" },
        { "id": 103, "eventId": 2, "name": "Abhijith", "email": "rohan@example.com" }
    ];

    // --- Loading Logic ---

    function loadEvents() {
        $.getJSON("events.json")
            .done(function (data) {
                eventsData = data;
                // Attempt to load registrations too
                $.getJSON("registrations.json")
                    .done(function (regData) { registrationsData = regData; })
                    .always(function () {
                        renderEvents();
                        renderParticipants();
                    });
            })
            .fail(function () {
                // Fallback for file:// protocol
                eventsData = [
                    { "id": 1, "title": "Quantum Computing Summit", "description": "Explore the future of qubits and quantum algorithms.", "date": "2026-05-15", "time": "10:00 AM", "totalSeats": 50, "remainingSeats": 48, "type": "offline", "image": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=400" },
                    { "id": 2, "title": "AI Ethics Workshop", "description": "Discussing the moral implications of artificial intelligence.", "date": "2026-05-16", "time": "02:00 PM", "totalSeats": 30, "remainingSeats": 2, "type": "online", "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400" },
                    { "id": 3, "title": "Full Stack Dev-Fest", "description": "Intensive workshop on modern web technologies.", "date": "2026-05-17", "time": "09:30 AM", "totalSeats": 100, "remainingSeats": 100, "type": "offline", "image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400" },
                    { "id": 4, "title": "Cybersecurity Boot Camp", "description": "Hands-on training for ethical hacking and defense.", "date": "2026-05-18", "time": "11:00 AM", "totalSeats": 40, "remainingSeats": 0, "type": "offline", "image": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400" },
                    { "id": 5, "title": "Blockchain & Web3 Expo", "description": "Deep dive into decentralized finance and NFTs.", "date": "2026-05-19", "time": "01:00 PM", "totalSeats": 60, "remainingSeats": 45, "type": "online", "image": "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=400" },
                    { "id": 6, "title": "UI/UX Design Masterclass", "description": "Crafting premium user experiences with Figma.", "date": "2026-05-20", "time": "04:00 PM", "totalSeats": 25, "remainingSeats": 5, "type": "online", "image": "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=400" },
                    { "id": 7, "title": "Robotics & IoT Fair", "description": "Showcasing the latest in hardware and automation.", "date": "2026-05-21", "time": "10:30 AM", "totalSeats": 80, "remainingSeats": 12, "type": "offline", "image": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400" },
                    { "id": 8, "title": "Cloud Native Summit", "description": "Scaling applications with Kubernetes and Docker.", "date": "2026-05-22", "time": "09:00 AM", "totalSeats": 120, "remainingSeats": 120, "type": "online", "image": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400" }
                ];
                registrationsData = initialRegistrations;
                renderEvents();
                renderParticipants();
            });
    }

    loadEvents();

    // --- Filtering & Sorting State ---
    let currentSearch = "";
    let currentFilter = "all";
    let currentSort = "date-asc";

    function renderEvents() {
        const grid = $("#eventGrid");
        const noEventsMsg = $("#noEventsMessage");
        grid.empty();

        // 1. Filter events based on search and type
        let filteredEvents = eventsData.filter(event => {
            const matchesSearch = event.title.toLowerCase().includes(currentSearch.toLowerCase());
            const matchesType = currentFilter === "all" || event.type === currentFilter;
            return matchesSearch && matchesType;
        });

        // 2. Sort filtered events
        filteredEvents.sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return currentSort === "date-asc" ? dateA - dateB : dateB - dateA;
        });

        // 3. Show/Hide Empty State
        if (filteredEvents.length === 0) {
            noEventsMsg.fadeIn();
            grid.hide();
        } else {
            noEventsMsg.hide();
            grid.show();
        }

        // 4. Render cards
        filteredEvents.forEach((event, index) => {
            const isSoldOut = event.remainingSeats <= 0;
            const participantCount = registrationsData.filter(r => r.eventId == event.id).length;

            const card = `
                <div class="event-card reveal" style="transition-delay: ${index * 60}ms" 
                     data-title="${event.title}" data-date="${event.date}" data-type="${event.type}">
                    <div class="event-image-container">
                        <img src="${event.image}" alt="${event.title}" class="event-image">
                        <div class="event-image-overlay"></div>
                        <span class="event-badge">${event.type.toUpperCase()}</span>
                    </div>
                    <div class="event-content">
                        <div class="event-date">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                            ${event.date} • ${event.time}
                        </div>
                        <h3 class="event-title">${event.title}</h3>
                        <p class="event-desc">${event.description}</p>
                        <div class="participant-badge">${participantCount} Participant${participantCount !== 1 ? 's' : ''}</div>
                        <div class="event-footer">
                            <div class="seats-info">
                                ${isSoldOut
                    ? '<span class="sold-out-badge">SOLD OUT</span>'
                    : `<span style="color: var(--text-muted)">Remaining:</span> <span class="seats-left">${event.remainingSeats}</span>`}
                            </div>
                            <button class="register-btn" data-id="${event.id}" ${isSoldOut ? 'disabled' : ''}>
                                ${isSoldOut ? 'Sold Out' : 'Register Now'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
            grid.append(card);
        });

        // Initialize Scroll Reveal after rendering
        initScrollReveal();
    }

    // --- Control Event Listeners ---

    // Search input (Real-time)
    $("#eventSearch").on("input", function () {
        currentSearch = $(this).val();
        renderEvents();
    });

    // Filter buttons
    $(document).on("click", ".filter-btn", function () {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");
        currentFilter = $(this).data("filter");
        renderEvents();
    });

    // Sort dropdown
    $("#eventSort").on("change", function () {
        currentSort = $(this).val();
        renderEvents();
    });

    // Clear filters empty state button
    $("#clearFiltersBtn").on("click", function () {
        $("#eventSearch").val("");
        currentSearch = "";
        currentFilter = "all";
        $(".filter-btn").removeClass("active");
        $('[data-filter="all"]').addClass("active");
        $("#eventSort").val("date-asc");
        currentSort = "date-asc";
        renderEvents();
    });

    function initScrollReveal() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal, section').forEach(el => observer.observe(el));
    }

    function renderParticipants() {
        const list = $("#participantsList");
        list.empty();

        eventsData.forEach(event => {
            const groupHtml = `
                <div class="participant-event-group" data-event-id="${event.id}">
                    <div class="participant-event-header">
                        <span class="event-group-title">${event.title}</span>
                        <button class="view-participants-btn" data-event-id="${event.id}">
                            View Participants
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 8px;"><path d="M6 9l6 6 6-6"/></svg>
                        </button>
                    </div>
                    <div class="participants-details" id="details-${event.id}">
                        <div class="participants-list-inner">
                            <div class="loading-small" style="padding: 10px; color: var(--text-muted);">Click to load participants...</div>
                        </div>
                    </div>
                </div>
            `;
            list.append(groupHtml);
        });
    }

    function getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    }

    // --- Dynamic Event Handling ---
    $(document).on("click", ".participant-event-header", function () {
        const eventId = $(this).parent().data("event-id");
        const details = $(`#details-${eventId}`);
        const btn = $(this).find(".view-participants-btn");

        if (!details.hasClass("expanded") && !details.hasClass("loaded")) {
            const listInner = details.find(".participants-list-inner");
            listInner.empty();

            // Fetch live participants from our state array
            const eventParticipants = registrationsData.filter(r => r.eventId == eventId);

            if (eventParticipants.length === 0) {
                listInner.html('<p style="padding: 20px; color: var(--text-muted); text-align: center;">No agents registered for this summit.</p>');
            } else {
                const grid = $('<div class="participants-grid"></div>');
                eventParticipants.forEach((p, idx) => {
                    const initials = getInitials(p.name);
                    const card = `
                        <div class="participant-card" style="animation-delay: ${idx * 60}ms">
                            <div class="participant-avatar-container">
                                <div class="participant-avatar">${initials}</div>
                                <div class="avatar-ring"></div>
                            </div>
                            <div class="participant-info">
                                <div class="participant-name">${p.name}</div>
                                <div class="participant-email">${p.email}</div>
                            </div>
                            <div class="participant-status">
                                <span class="status-dot"></span>
                                SECURE
                            </div>
                        </div>
                    `;
                    grid.append(card);
                });
                listInner.append(grid);
            }
            details.addClass("loaded");
        }
        details.toggleClass("expanded");
        btn.toggleClass("active");
    });

    // --- Navbar Scroll Effect ---
    $(window).on("scroll", function () {
        if ($(window).scrollTop() > 50) {
            $(".glass-navbar").addClass("scrolled");
        } else {
            $(".glass-navbar").removeClass("scrolled");
        }
    });

    // Registration Flow
    function validateForm() {
        const name = $("#userName").val().trim();
        const email = $("#userEmail").val().trim();
        const studentClass = $("#userClass").val().trim();
        const dept = $("#userDept").val();
        const year = $("#userYear").val();

        const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const isValid = name && isEmailValid && studentClass && dept && year;

        $(".submit-form-btn").prop("disabled", !isValid).css("opacity", isValid ? "1" : "0.5");
        return isValid;
    }

    $(document).on("click", ".register-btn", function () {
        const eventId = $(this).data("id");
        const event = eventsData.find(e => e.id == eventId);
        if (event && event.remainingSeats > 0) {
            $("#eventId").val(eventId);
            $("#modalEventTitle").text(`Register for ${event.title}`);
            $("#registrationModal").addClass("active");
            $("body").css("overflow", "hidden");
            validateForm(); // Initial check
        }
    });

    // Real-time validation
    $("#registrationForm input, #registrationForm select").on("input change", function () {
        $(this).closest(".form-group").find(".error-msg").fadeOut();
        validateForm();
    });

    // --- Custom Dropdown Logic ---
    $(document).on("click", ".dropdown-trigger", function (e) {
        e.stopPropagation();
        const dropdown = $(this).parent();
        $(".custom-dropdown").not(dropdown).removeClass("active");
        dropdown.toggleClass("active");
    });

    $(document).on("click", ".option", function (e) {
        e.stopPropagation();
        const option = $(this);
        const dropdown = option.closest(".custom-dropdown");
        const trigger = dropdown.find(".dropdown-trigger");
        const input = dropdown.find("input[type='hidden']");
        const value = option.data("value");

        // Update trigger and hidden input
        trigger.find(".selected-value").text(value);
        input.val(value).trigger("change");

        // Update active/selection states
        dropdown.find(".option").removeClass("selected");
        option.addClass("selected");
        dropdown.addClass("has-selection");
        dropdown.removeClass("active");

        validateForm();
    });

    // Close dropdowns on click outside
    $(document).on("click", function () {
        $(".custom-dropdown").removeClass("active");
    });

    $("#closeModal, #closeSuccess, .modal-overlay").on("click", function (e) {
        if (e.target !== this && !$(e.target).hasClass('modal-overlay')) return;
        $(".modal-overlay").removeClass("active");
        $("body").css("overflow", "auto");

        // Reset form and custom components
        $("#registrationForm")[0].reset();

        $(".custom-dropdown").each(function () {
            const dropdown = $(this);
            const defaultText = dropdown.attr("id") === "deptDropdown" ? "Select Department" : "Select Year of Study";
            dropdown.find(".selected-value").text(defaultText);
            dropdown.find("input[type='hidden']").val("");
            dropdown.find(".option").removeClass("selected");
            dropdown.removeClass("active").removeClass("has-selection");
        });

        $(".error-msg").hide();
    });

    $("#registrationForm").on("submit", function (e) {
        e.preventDefault();

        const name = $("#userName").val().trim();
        const email = $("#userEmail").val().trim();
        const studentClass = $("#userClass").val().trim();
        const dept = $("#userDept").val();
        const year = $("#userYear").val();
        const eventId = $("#eventId").val();

        // Final validation check
        let hasError = false;
        if (!name) { $("#nameError").fadeIn(); hasError = true; }
        if (!email.includes("@")) { $("#emailError").fadeIn(); hasError = true; }
        if (!studentClass) { $("#classError").fadeIn(); hasError = true; }
        if (!dept) { $("#deptError").fadeIn(); hasError = true; }
        if (!year) { $("#yearError").fadeIn(); hasError = true; }

        if (hasError) return;

        // Decrement remaining seats
        const eventIndex = eventsData.findIndex(e => e.id == eventId);
        eventsData[eventIndex].remainingSeats -= 1;

        // Add user to the core registration data dynamically
        const newRegistration = {
            id: Date.now(),
            eventId: Number(eventId),
            name: name,
            email: email,
            dept: dept,
            year: year
        };
        registrationsData.push(newRegistration);

        renderEvents();

        // Refresh participants list if it was open
        $(`#details-${eventId}`).removeClass("loaded").removeClass("expanded");
        $(`.view-participants-btn[data-event-id="${eventId}"]`).removeClass("active");

        $("#registrationModal").removeClass("active");
        $("#successEventName").text(eventsData[eventIndex].title);
        $("#successModal").addClass("active");
        $("#registrationForm")[0].reset();
    });
});

// --- Optimized Performance 3D Interaction: 3D Tilt & Spotlight ---
let rafId = null;

$(document).on("mousemove", ".event-card", function (e) {
    const card = $(this);

    if (rafId) {
        cancelAnimationFrame(rafId);
    }

    rafId = requestAnimationFrame(() => {
        const rect = card[0].getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Update Spotlight Position (CSS Variables)
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;
        card.css({
            "--mouse-x": `${xPercent}%`,
            "--mouse-y": `${yPercent}%`
        });

        // Premium 3D Tilt (Desktop Only)
        if (window.innerWidth >= 1024) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Refined tilt formula for high-end feel
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            card.css({
                "transform": `perspective(2000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.04)`,
                "z-index": "100"
            });
        }
    });
});

$(document).on("mouseleave", ".event-card", function () {
    if (rafId) {
        cancelAnimationFrame(rafId);
    }
    $(this).css({
        "transform": "perspective(2000px) rotateX(0) rotateY(0) translateY(0) scale(1)",
        "z-index": "1",
        "--mouse-x": "50%",
        "--mouse-y": "50%"
    });
});

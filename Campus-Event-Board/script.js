// Author: Ralph Arthur
// Project: Campus Event Board
// ChatGPT used for JavaScript guidance and troubleshooting.
// Mobile navigation menu

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {
    navigation.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        navigation.classList.contains("active")
    );
});
// Display campus events

const eventList = document.getElementById("event-list");

function displayEvents(eventArray) {
    eventList.innerHTML = "";
    if (eventArray.length === 0) {
        eventList.innerHTML = "<p>No matching events found.</p>";
        return;
    }
    for (const event of eventArray) {
        const available = event.capacity - event.registered;
        const status = available === 0 ? "Full" : "Available";
        eventList.innerHTML += `
            <article class="event-card">
                <img src="${event.image}" alt="${event.category} events">
                <h3>${event.name}</h3>
                <p>Category: ${event.category}</p>
                <p>Date: ${event.date}</p>
                <p>Location: ${event.location}</p>
                <p>Available Spots: ${available}</p>
          <p class="${status.toLowerCase()}">${status}</p>
                </article>
        `;
    }
}

if (eventList) {
    displayEvents(events);
}
// Display featured events on the homepage

const featuredEvents = document.getElementById("featured-events");

if (featuredEvents) {
    const featured = [events[0], events[2], events[4]];

    for (const event of featured) {
        featuredEvents.innerHTML += `
            <article class="event-card">
                <img src="${event.image}" alt="${event.category} events">
                <h3>${event.name}</h3>
                <p>Date: ${event.date}</p>
                <p>Location: ${event.location}</p>
                <p>Available Spots: ${event.capacity - event.registered}</p>
            </article>
        `;
    }
}// Search and filter events

const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category");

function filterEvents() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredEvents = events.filter(function (event) {
        const matchesSearch = event.name.toLowerCase().includes(searchText) ||
            event.category.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "All" ||
            event.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayEvents(filteredEvents);
}

if (searchInput && categoryFilter) {
    searchInput.addEventListener("input", filterEvents);
    categoryFilter.addEventListener("change", filterEvents);
}
// Populate registration dropdown

const eventSelect = document.getElementById("event");

if (eventSelect) {
    for (const event of events) {
        const option = document.createElement("option");

        option.value = event.id;
        const available = event.capacity - event.registered;

        option.textContent = `${event.name} (${available} spots left)`;

        eventSelect.appendChild(option);
    }
}// Collect registration form information

const registrationForm = document.getElementById("registration-form");

if (registrationForm) {
    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();
        document.getElementById("confirmation").textContent = "";
        const firstName = document.getElementById("first-name").value.trim();
        const lastName = document.getElementById("last-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const selectedEvent = Number(eventSelect.value);
        const guests = Number(document.getElementById("guests").value);

        // Validate registration information

        let valid = true;

        document.querySelectorAll("#registration-form span").forEach(function (span) {
            span.textContent = "";
        });

        if (firstName === "") {
            document.getElementById("first-name-error").textContent =
                "First name is required.";
            valid = false;
        }

        if (lastName === "") {
            document.getElementById("last-name-error").textContent =
                "Last name is required.";
            valid = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById("email-error").textContent =
                "Enter a valid email address.";
            valid = false;
        }

        if (!/^\d{10}$/.test(phone)) {
            document.getElementById("phone-error").textContent =
                "Enter a 10-digit phone number.";
            valid = false;
        }

        if (selectedEvent === 0) {
            document.getElementById("event-error").textContent =
                "Please select an event.";
            valid = false;
        }

        if (!Number.isInteger(guests) || guests < 1 || guests > 4) {
            document.getElementById("guests-error").textContent =
                "Enter between 1 and 4 guests.";
            valid = false;
        }

        if (!valid) {
            return;
        }
        // Check event capacity

        const chosenEvent = events.find(function (event) {
            return event.id === selectedEvent;
        });

        const available = chosenEvent.capacity - chosenEvent.registered;

        if (guests > available) {
            document.getElementById("event-error").textContent =
                "Not enough available spots for this event.";
            return;
        }
        // Complete successful registration

        chosenEvent.registered += guests;

        const remaining = chosenEvent.capacity - chosenEvent.registered;
        eventSelect.options[eventSelect.selectedIndex].textContent =
            `${chosenEvent.name} (${remaining} spots left)`;
        document.getElementById("confirmation").textContent =
            `Thank you, ${firstName}! You successfully registered ${guests} guest(s) for ${chosenEvent.name}. Remaining spots: ${remaining}.`;

        registrationForm.reset();
    });
}

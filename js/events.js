/* =========================================================
   SMIU Events Portal - Shared Events Data + Rendering Logic
   Used by: events.html (grid, search, filter, schedule table)
            event-details.html (single event lookup via ?id=)
            index.html (carousel + upcoming events)
   ========================================================= */

const EVENTS_DATA = [
  {
    id: 1,
    title: "SMIU Tech Fest 2026",
    date: "2026-01-15",
    displayDate: "Jan 15, 2026",
    time: "10:00 AM - 05:00 PM",
    venue: "Main Auditorium",
    organizer: "Computer Science Society",
    fee: "Rs. 300",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    short: "A day of coding competitions, tech talks, and project exhibitions.",
    long: "SMIU Tech Fest 2026 brings together students passionate about technology for a full day of coding competitions, guest tech talks, and a project exhibition showcasing student innovation across AI, web, and mobile development.",
    schedule: [
      { time: "10:00 AM", activity: "Registration & Opening Ceremony" },
      { time: "11:00 AM", activity: "Keynote: Future of AI" },
      { time: "01:00 PM", activity: "Coding Competition Round 1" },
      { time: "03:00 PM", activity: "Project Exhibition" },
      { time: "04:30 PM", activity: "Prize Distribution" }
    ],
    speakers: [
      { name: "Dr. Ayesha Khan", title: "AI Researcher, SMIU Faculty" },
      { name: "Bilal Ahmed", title: "Software Engineer, TechCorp" }
    ],
    rules: [
      "Participants must register before the deadline.",
      "Teams can have a maximum of 3 members.",
      "University ID card is mandatory for entry."
    ]
  },
  {
    id: 2,
    title: "Cultural Night 2026",
    date: "2026-02-10",
    displayDate: "Feb 10, 2026",
    time: "06:00 PM - 10:00 PM",
    venue: "SMIU Open Ground",
    organizer: "Media & Arts Society",
    fee: "Rs. 200",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    short: "An evening of music, dance performances, and cultural diversity.",
    long: "Cultural Night celebrates the diversity of SMIU's student body with live music, traditional dance performances, and food stalls representing cultures from across Pakistan.",
    schedule: [
      { time: "06:00 PM", activity: "Welcome & Opening Remarks" },
      { time: "07:00 PM", activity: "Dance Performances" },
      { time: "08:30 PM", activity: "Live Music" },
      { time: "09:30 PM", activity: "Closing & Group Photo" }
    ],
    speakers: [
      { name: "Student Affairs Office", title: "Host" }
    ],
    rules: [
      "Entry on student card only.",
      "No outside food or drinks allowed.",
      "Maintain decorum during performances."
    ]
  },
  {
    id: 3,
    title: "Annual Sports Gala",
    date: "2026-03-05",
    displayDate: "Mar 5, 2026",
    time: "09:00 AM - 06:00 PM",
    venue: "SMIU Sports Complex",
    organizer: "Sports Society",
    fee: "Free",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    short: "Inter-department cricket, football, and athletics competitions.",
    long: "The Annual Sports Gala features inter-department competitions in cricket, football, badminton, and athletics, promoting fitness and healthy competition among students.",
    schedule: [
      { time: "09:00 AM", activity: "Opening March & Flag Hoisting" },
      { time: "10:00 AM", activity: "Cricket Matches" },
      { time: "01:00 PM", activity: "Football Matches" },
      { time: "04:00 PM", activity: "Athletics Finals" },
      { time: "05:30 PM", activity: "Closing Ceremony & Trophies" }
    ],
    speakers: [
      { name: "Coach Imran Sheikh", title: "Director of Sports" }
    ],
    rules: [
      "Players must wear appropriate sports kit.",
      "Each department can register one team per sport.",
      "Decisions of the referees are final."
    ]
  },
  {
    id: 4,
    title: "Career & Internship Expo",
    date: "2026-03-20",
    displayDate: "Mar 20, 2026",
    time: "10:00 AM - 04:00 PM",
    venue: "Convocation Hall",
    organizer: "Career Development Office",
    fee: "Free",
    category: "Business",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    short: "Meet recruiters and explore internship & job opportunities.",
    long: "Connect directly with recruiters from leading companies, attend resume-building workshops, and explore internship and full-time opportunities across industries.",
    schedule: [
      { time: "10:00 AM", activity: "Expo Floor Opens" },
      { time: "12:00 PM", activity: "Resume Review Workshop" },
      { time: "02:00 PM", activity: "Panel: Landing Your First Job" },
      { time: "03:30 PM", activity: "Networking Session" }
    ],
    speakers: [
      { name: "HR Panel", title: "Partner Companies" }
    ],
    rules: [
      "Bring printed copies of your resume.",
      "Business casual dress code recommended.",
      "Pre-registration required for the panel session."
    ]
  },
  {
    id: 5,
    title: "Hackathon 48",
    date: "2026-04-02",
    displayDate: "Apr 2, 2026",
    time: "48-hour event",
    venue: "CS Department Labs",
    organizer: "Computer Science Society",
    fee: "Rs. 500 per team",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    short: "48 hours to design, build, and pitch a working prototype.",
    long: "Hackathon 48 challenges student teams to build a working software prototype in 48 hours, with mentorship from industry professionals and prizes for the top three teams.",
    schedule: [
      { time: "Day 1, 09:00 AM", activity: "Problem Statement Reveal" },
      { time: "Day 1, 10:00 AM", activity: "Hacking Begins" },
      { time: "Day 2, 06:00 PM", activity: "Mentor Check-ins" },
      { time: "Day 3, 09:00 AM", activity: "Final Submissions" },
      { time: "Day 3, 02:00 PM", activity: "Pitching & Judging" }
    ],
    speakers: [
      { name: "Panel of Judges", title: "Industry Mentors" }
    ],
    rules: [
      "Teams of 2-4 members.",
      "All code must be written during the event.",
      "Final pitch limited to 5 minutes per team."
    ]
  },
  {
    id: 6,
    title: "Literary Fest",
    date: "2026-04-18",
    displayDate: "Apr 18, 2026",
    time: "11:00 AM - 04:00 PM",
    venue: "Seminar Hall",
    organizer: "Literary & Debating Society",
    fee: "Rs. 100",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
    short: "Debates, poetry recitals, and creative writing competitions.",
    long: "The Literary Fest showcases student talent in debate, poetry, and creative writing through a series of competitions judged by faculty and guest writers.",
    schedule: [
      { time: "11:00 AM", activity: "Debate Competition" },
      { time: "01:00 PM", activity: "Poetry Recital" },
      { time: "02:30 PM", activity: "Creative Writing Contest" },
      { time: "03:45 PM", activity: "Award Ceremony" }
    ],
    speakers: [
      { name: "Prof. Sana Malik", title: "Head of Languages Dept." }
    ],
    rules: [
      "Each participant may enter a maximum of two categories.",
      "Original work only - plagiarism leads to disqualification.",
      "Time limits for debate and recital will be strictly enforced."
    ]
  },
  {
    id: 7,
    title: "Entrepreneurship Summit",
    date: "2026-05-08",
    displayDate: "May 8, 2026",
    time: "10:00 AM - 03:00 PM",
    venue: "Business Incubation Center",
    organizer: "Entrepreneurship Society",
    fee: "Rs. 250",
    category: "Business",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
    short: "Pitch your startup idea to a panel of investors and mentors.",
    long: "Student entrepreneurs pitch their startup ideas to a panel of local investors and business mentors, with the winning team receiving seed funding and incubation support.",
    schedule: [
      { time: "10:00 AM", activity: "Opening Talk: Startup Ecosystem" },
      { time: "11:30 AM", activity: "Pitch Sessions" },
      { time: "01:30 PM", activity: "Mentor Feedback Rounds" },
      { time: "02:30 PM", activity: "Winner Announcement" }
    ],
    speakers: [
      { name: "Faraz Qureshi", title: "Angel Investor" }
    ],
    rules: [
      "Pitch decks must be submitted 48 hours in advance.",
      "Each team gets a 7-minute pitch slot.",
      "Only currently enrolled students may participate."
    ]
  },
  {
    id: 8,
    title: "Blood Donation Drive",
    date: "2026-05-20",
    displayDate: "May 20, 2026",
    time: "09:00 AM - 02:00 PM",
    venue: "Student Affairs Lawn",
    organizer: "Community Welfare Society",
    fee: "Free",
    category: "Social",
    image: "https://images.unsplash.com/photo-1615461066159-fea0960485d5?auto=format&fit=crop&w=800&q=80",
    short: "Donate blood and support patients in partner hospitals.",
    long: "In partnership with local hospitals, the Community Welfare Society organizes a blood donation drive on campus to support patients in need.",
    schedule: [
      { time: "09:00 AM", activity: "Registration & Screening" },
      { time: "10:00 AM", activity: "Donation Begins" },
      { time: "01:00 PM", activity: "Refreshments for Donors" }
    ],
    speakers: [
      { name: "Medical Team", title: "Partner Hospital Staff" }
    ],
    rules: [
      "Donors must be 18 years or older and in good health.",
      "Bring your student ID card.",
      "Avoid donating on an empty stomach."
    ]
  },
  {
    id: 9,
    title: "Robotics Workshop",
    date: "2026-06-04",
    displayDate: "Jun 4, 2026",
    time: "02:00 PM - 05:00 PM",
    venue: "Robotics Lab",
    organizer: "Computer Science Society",
    fee: "Rs. 150",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    short: "Hands-on introduction to building and programming robots.",
    long: "A hands-on workshop introducing students to basic robotics concepts, including circuit assembly and programming simple autonomous behaviors.",
    schedule: [
      { time: "02:00 PM", activity: "Intro to Robotics Kits" },
      { time: "03:00 PM", activity: "Hands-on Build Session" },
      { time: "04:30 PM", activity: "Demo & Wrap-up" }
    ],
    speakers: [
      { name: "Eng. Hamza Tariq", title: "Robotics Instructor" }
    ],
    rules: [
      "Limited to 40 participants - first come, first served.",
      "No prior robotics experience required.",
      "Laptops will be provided for programming."
    ]
  },
  {
    id: 10,
    title: "Inter-University Debate Championship",
    date: "2026-06-15",
    displayDate: "Jun 15, 2026",
    time: "10:00 AM - 05:00 PM",
    venue: "Main Auditorium",
    organizer: "Literary & Debating Society",
    fee: "Free",
    category: "Academic",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    short: "Teams from across the city compete in English & Urdu debates.",
    long: "SMIU hosts teams from universities across the city to compete in English and Urdu debate rounds, culminating in a grand final judged by senior academics.",
    schedule: [
      { time: "10:00 AM", activity: "Preliminary Rounds" },
      { time: "01:00 PM", activity: "Semi-Finals" },
      { time: "03:30 PM", activity: "Grand Final" },
      { time: "04:30 PM", activity: "Award Ceremony" }
    ],
    speakers: [
      { name: "Panel of Adjudicators", title: "Senior Faculty & Guests" }
    ],
    rules: [
      "Each university may send a maximum of two teams.",
      "Motions will be shared one hour before each round.",
      "Strict time limits apply for all speakers."
    ]
  },
  {
    id: 11,
    title: "Annual Sports Week",
    date: "2026-07-01",
    displayDate: "Jul 1, 2026",
    time: "All Week, 09:00 AM onward",
    venue: "SMIU Sports Complex",
    organizer: "Sports Society",
    fee: "Free",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1434596922112-19c563067271?auto=format&fit=crop&w=800&q=80",
    short: "A week-long celebration of sports with daily tournaments.",
    long: "A week-long multi-sport event featuring daily tournaments in basketball, table tennis, volleyball, and chess, open to all students.",
    schedule: [
      { time: "Mon-Tue", activity: "Basketball & Volleyball" },
      { time: "Wed-Thu", activity: "Table Tennis & Chess" },
      { time: "Fri", activity: "Finals & Closing Ceremony" }
    ],
    speakers: [
      { name: "Coach Imran Sheikh", title: "Director of Sports" }
    ],
    rules: [
      "Daily registration closes one hour before each tournament.",
      "Sportsmanship conduct is mandatory.",
      "Medical clearance required for contact sports."
    ]
  },
  {
    id: 12,
    title: "Alumni Homecoming Meet",
    date: "2026-07-22",
    displayDate: "Jul 22, 2026",
    time: "05:00 PM - 09:00 PM",
    venue: "Convocation Hall",
    organizer: "Student Affairs Office",
    fee: "Free",
    category: "Social",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    short: "Reconnect with SMIU alumni and build your professional network.",
    long: "An evening bringing together current students and SMIU alumni for networking, mentorship conversations, and shared memories of campus life.",
    schedule: [
      { time: "05:00 PM", activity: "Registration & Welcome Tea" },
      { time: "06:00 PM", activity: "Alumni Panel Discussion" },
      { time: "07:30 PM", activity: "Networking Dinner" }
    ],
    speakers: [
      { name: "SMIU Alumni Association", title: "Guests of Honor" }
    ],
    rules: [
      "Open to current students and registered alumni only.",
      "RSVP required by the registration deadline.",
      "Formal dress code."
    ]
  }
];

function categoryBadgeClass(category) {
  return "badge-" + category.toLowerCase();
}

function buildEventCard(event) {
  return `
    <div class="col-12 col-md-6 col-lg-3 mb-4 event-item"
         data-title="${event.title.toLowerCase()}" data-category="${event.category}">
      <div class="card event-card">
        <img src="${event.image}" class="card-img-top" alt="${event.title} event banner">
        <div class="card-body d-flex flex-column">
          <span class="badge ${categoryBadgeClass(event.category)} mb-2 align-self-start">${event.category}</span>
          <h5 class="card-title">${event.title}</h5>
          <p class="event-meta mb-2"><i class="bi bi-calendar-event me-1"></i>${event.displayDate}</p>
          <p class="card-text flex-grow-1">${event.short}</p>
          <a href="event-details.html?id=${event.id}" class="btn btn-smiu-primary mt-2">View Details</a>
        </div>
      </div>
    </div>`;
}

function renderEventsGrid(containerId, events) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = events.map(buildEventCard).join("");
}

function renderScheduleTable(tbodyId, events) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  tbody.innerHTML = events
    .map(
      (e) => `
      <tr>
        <td>${e.displayDate}</td>
        <td>${e.title}</td>
        <td>${e.venue}</td>
        <td><span class="badge ${categoryBadgeClass(e.category)}">${e.category}</span></td>
      </tr>`
    )
    .join("");
}

/* ---------- Events page: search + filter ---------- */
function initEventsPage() {
  const grid = document.getElementById("eventsGrid");
  if (!grid) return;

  renderEventsGrid("eventsGrid", EVENTS_DATA);
  renderScheduleTable("scheduleTableBody", EVENTS_DATA);

  const searchInput = document.getElementById("eventSearch");
  const categorySelect = document.getElementById("categoryFilter");
  const noResults = document.getElementById("noResultsMessage");

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;

    const filtered = EVENTS_DATA.filter((e) => {
      const matchesTitle = e.title.toLowerCase().includes(query);
      const matchesCategory = category === "all" || e.category === category;
      return matchesTitle && matchesCategory;
    });

    renderEventsGrid("eventsGrid", filtered);
    noResults.style.display = filtered.length === 0 ? "block" : "none";
    grid.style.display = filtered.length === 0 ? "none" : "flex";
  }

  searchInput.addEventListener("input", applyFilters);
  categorySelect.addEventListener("change", applyFilters);
}

/* ---------- Event details page ---------- */
function initEventDetailsPage() {
  const container = document.getElementById("eventDetailsContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"), 10) || 1;
  const event = EVENTS_DATA.find((e) => e.id === id) || EVENTS_DATA[0];

  document.title = event.title + " - SMIU Events Portal";
  document.getElementById("eventBanner").src = event.image;
  document.getElementById("eventBanner").alt = event.title + " banner image";
  document.getElementById("eventTitle").textContent = event.title;
  document.getElementById("eventCategoryBadge").textContent = event.category;
  document.getElementById("eventCategoryBadge").className = "badge " + categoryBadgeClass(event.category);
  document.getElementById("eventLongDesc").textContent = event.long;
  document.getElementById("eventDate").textContent = event.displayDate;
  document.getElementById("eventTime").textContent = event.time;
  document.getElementById("eventVenue").textContent = event.venue;
  document.getElementById("eventOrganizer").textContent = event.organizer;
  document.getElementById("eventFee").textContent = event.fee;
  document.getElementById("registerEventName").textContent = event.title;
  document.getElementById("modalEventName").value = event.title;

  document.getElementById("eventScheduleList").innerHTML = event.schedule
    .map((s) => `<li class="list-group-item"><strong>${s.time}</strong> - ${s.activity}</li>`)
    .join("");

  document.getElementById("eventSpeakersList").innerHTML = event.speakers
    .map((s) => `<li class="list-group-item"><strong>${s.name}</strong> - ${s.title}</li>`)
    .join("");

  document.getElementById("eventRulesList").innerHTML = event.rules
    .map((r) => `<li class="list-group-item">${r}</li>`)
    .join("");
}

/* ---------- Homepage: carousel + upcoming events ---------- */
function initHomepageEvents() {
  const upcomingContainer = document.getElementById("upcomingEventsGrid");
  if (upcomingContainer) {
    renderEventsGrid("upcomingEventsGrid", EVENTS_DATA.slice(0, 4));
  }

  const carouselInner = document.getElementById("carouselInner");
  if (carouselInner) {
    const featured = EVENTS_DATA.slice(0, 3);
    carouselInner.innerHTML = featured
      .map(
        (e, index) => `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
          <img src="${e.image}" class="d-block w-100" style="height:480px;object-fit:cover;" alt="${e.title} featured banner">
          <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h5>${e.title}</h5>
            <p>${e.short}</p>
            <a href="event-details.html?id=${e.id}" class="btn btn-smiu-primary btn-sm">View Details</a>
          </div>
        </div>`
      )
      .join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initEventsPage();
  initEventDetailsPage();
  initHomepageEvents();
});

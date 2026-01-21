// Mok

const events = [
  {
    title: "INFJ Personality Type - Coffee Shop Meet & Greet",
    description: "Being an INFJ",
    date: new Date(2026, 0, 23, 15),
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1037&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D%201037w",
    type: "offline",
    attendees: 99,
    category: "Hobbies and Passions",
    distance: 50,
    spots: 2,
  },
  {
    title:
      "NYC AI Users - AI Tech Talks, Demo & Social: RAG Search and Customer Experience",
    description: "New York AI Users",
    date: new Date(2026, 0, 11, 11, 30),
    image:
      "https://images.unsplash.com/photo-1696258686454-60082b2c33e2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "online",
    attendees: 43,
    category: "Technology",
    distance: 25,
  },
  {
    title: "Book 40+ Appointments Per Month Using AI and Automation",
    description: "New Jersey Business Network",
    date: new Date(2026, 0, 16, 14),
    image:
      "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "online",
    category: "Technology",
    distance: 10,
  },
  {
    title: "Dump writing group weekly meetup",
    description: "Dump writing group",
    date: new Date(2026, 0, 13, 11),
    image:
      "https://plus.unsplash.com/premium_photo-1678453146992-b80d66df9152?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "offline",
    category: "Business",
    distance: 100,
    spots: 3,
  },
  {
    title: "Over 40s, 50s, & 60s Senior Singles Chat, Meet & Dating Community",
    description: "Over 40s, 50s, 60s Singles Chat, Meet & Dating Community",
    date: new Date(2026, 0, 14, 11),
    image:
      "https://plus.unsplash.com/premium_photo-1706005542509-a460d6efecb0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "online",
    attendees: 140,
    category: "Social Activities",
    distance: 75,
    spots: 4,
  },
  {
    title: "All Nations - Manhattan Missions Church Bible Study",
    description: "Manhattan Bible Study Meetup Group",
    date: new Date(2026, 0, 14, 11),
    image:
      "https://plus.unsplash.com/premium_photo-1679488248784-65a638a3d3fc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    type: "offline",
    category: "Health and Wellbeing",
    distance: 15,
  },
];

// Const
const buttons = document.querySelectorAll(
  ".content_links_menu__list_item__btn"
);
const submenus = document.querySelectorAll(
  ".content_links_menu__list_item_submenu"
);
const eventsContainer = document.querySelector(".events");
const reset = document.querySelector(".content_links_menu__list_reset");

buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const filter = btn.dataset.filter;
    const currentSubmenu = document.querySelector(
      `.content_links_menu__list_item_submenu[data-for="${filter}"]`
    );
    if (!currentSubmenu) return;
    const rect = btn.getBoundingClientRect();
    currentSubmenu.style.top = `${rect.bottom + 5}px`;
    currentSubmenu.style.left = `${rect.left}px`;
    currentSubmenu.classList.toggle("open");

    submenus.forEach((menu) => {
      if (menu !== currentSubmenu) menu.classList.remove("open");
    });

    // Close submenu - hover mouse
    buttons.forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        submenus.forEach((menu) => {
          if (menu.classList.contains("open")) {
            menu.classList.remove("open");
          }
        });
      });
    });

    //close submenu by click on white page outside the menus and btns
    document.addEventListener("click", (e) => {
      submenus.forEach((menu) => {
        const filter = menu.dataset.for;
        const btn = document.querySelector(
          `.content_links_menu__list_item__btn[data-filter="${filter}"]`
        );
        if (!menu.contains(e.target) && !btn.contains(e.target)) {
          menu.classList.remove("open");
        }
      });
    });
  });
});

// Filters stand

const filters = {
  type: "Any type",
  distance: "Any distance",
  category: "Any category",
  date: null,
};

/************
 Select in SUBMENU
 ************/
document
  .querySelectorAll(".content_links_menu__list_item_submenu a")
  .forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const value = link.textContent.trim();
      const filterType = link.closest(".content_links_menu__list_item_submenu")
        .dataset.for;
      const btn = document.querySelector(
        `.content_links_menu__list_item__btn[data-filter="${filterType}"]`
      );

      switch (filterType) {
        case "type":
          filters.type = value;
          break;
        case "distance":
          filters.distance = value;
          break;
        case "category":
          filters.category = value;
          break;
        case "date":
          filters.date = value;
          break;
      }
      btn.childNodes[0].textContent = value + " ";
      applyFilters();
      link
        .closest(".content_links_menu__list_item_submenu")
        .classList.remove("open");
    });
  });

/************
 Data filter
 ************/
const dateInput = document.querySelector(
  ".content_links_menu__list_item_submenu input[type='date']"
);

if (dateInput) {
  dateInput.addEventListener("change", () => {
    filters.date = dateInput.value || null;
    applyFilters();
  });
}

/************
 Filter
 ************/

function applyFilters() {
  const filteredEvents = events.filter((event) => {
    const typeMatch =
      filters.type.toLowerCase() === "any type" ||
      event.type.toLowerCase() === filters.type.toLowerCase();

    const distanceMatch =
      filters.distance === "Any distance" ||
      (event.distance != null && event.distance <= parseInt(filters.distance));

    const categoryMatch =
      filters.category.toLowerCase() === "any category" ||
      event.category.toLowerCase() === filters.category.toLowerCase();

    const dateMatch =
      !filters.date || event.date.toISOString().split("T")[0] === filters.date;

    return typeMatch && distanceMatch && categoryMatch && dateMatch;
  });

  renderEvents(filteredEvents);
}

/************
 Render on page
 ************/
function renderEvents(list) {
  if (!eventsContainer) return;

  eventsContainer.innerHTML = "";

  if (!list.length) {
    eventsContainer.innerHTML = "<p>No events found</p>";
    return;
  }

  list.forEach((event) => {
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML = `
      <div class="content_links_list">
          <div class="content_links_list_event">
            <img src="${
              event.image
            }" alt="Event online" class="content_links_list_event_img"/>
            ${
              event.type == "online"
                ? `<div class="content_links_list_event_online">
              <img src="./images/camera.svg" alt="" />
              <span>Online Event</span>
              </div>`
                : ""
            }
            <div class="content_links_list_event_description">
              <span class="content_links_list_event_description_data"
                >${event.date.toUTCString()}</span
              >
              <h4>${event.title}</h4>
              <p>${event.category} (${event.distance} km)</p>
            ${
              event.type == "online"
                ? `<p class="content_links_list_event_description_online-mobile">
              <img src="./images/camera.svg" alt="" />
              <span>Online Event</span>
              </p>`
                : ""
            }
               <div class="content_links_list_event_description_attendes">
                    ${
                      event.attendees != null && event.spots != null
                        ? `<span class="content_links_list_event_description_attendes_number">
                        ${event.attendees} attendees</span>
                        <span>&middot;</span>
                        <span class="content_links_list_event_description_attendes_spots">
                          ${event.spots} spots left</span>`
                        : event.attendees != null
                        ? `<span class="content_links_list_event_description_attendes_number">
                        ${event.attendees} attendees</span>`
                        : event.spots != null
                        ? `<span class="content_links_list_event_description_attendes_spots_only">
                        ${event.spots} spots left</span>`
                        : ""
                    }
              </div>
            </div>
          </div>
    `;
    eventsContainer.appendChild(card);
  });
}

// Reset filters button
reset.addEventListener("click", (e) => {
  e.preventDefault();

  filters.type = "Any type";
  filters.distance = "Any distance";
  filters.category = "Any category";
  filters.date = null;

  // btn text
  document.querySelector('[data-filter="type"]').childNodes[0].textContent =
    "Any type ";
  document.querySelector('[data-filter="distance"]').childNodes[0].textContent =
    "Any distance ";
  document.querySelector('[data-filter="category"]').childNodes[0].textContent =
    "Any category ";
  document.querySelector('[data-filter="date"]').childNodes[0].textContent =
    "Any date ";

  // data filter
  if (dateInput) {
    dateInput.value = "";
  }

  applyFilters();
});

/************
 End
 ************/
applyFilters();

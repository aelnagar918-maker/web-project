
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cards = document.querySelectorAll(".committee-card");
const emptyMessage = document.getElementById("emptyMessage");

function filterCommittees() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    cards.forEach(function(card) {

        const name = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector(".committee-description").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            name.includes(searchValue) ||
            description.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    emptyMessage.hidden = visibleCount !== 0;
}

// Search and Filter
searchInput.addEventListener("input", filterCommittees);
categoryFilter.addEventListener("change", filterCommittees);


// Committee Details
const modal = document.getElementById("detailsModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTasks = document.getElementById("modalTasks");
const closeModal = document.getElementById("closeModal");

const detailsButtons = document.querySelectorAll(".details-btn");

detailsButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        modalTitle.textContent = button.dataset.title;

        modalDescription.textContent = button.dataset.description;

        modalTasks.innerHTML = "";

        const tasks = button.dataset.tasks.split(",");

        tasks.forEach(function(task) {

            const li = document.createElement("li");
            li.textContent = task;

            modalTasks.appendChild(li);

        });

        modal.classList.add("show");

    });

});

// Close Modal
closeModal.addEventListener("click", function() {
    modal.classList.remove("show");
});

// Close when clicking outside
modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        modal.classList.remove("show");
    }

});

// Close with Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        modal.classList.remove("show");
    }

});

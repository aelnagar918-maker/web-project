
const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const members = document.querySelectorAll(".member-card");
const memberCount = document.getElementById("memberCount");
const emptyMessage = document.getElementById("emptyMessage");

function filterMembers() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedRole = roleFilter.value;

    let visibleCount = 0;

    members.forEach(function(member) {
        const name = member.querySelector("h3").textContent.toLowerCase();
        const position = member.querySelector(".position").textContent.toLowerCase();
        const role = member.dataset.role;

        const matchesSearch =
            name.includes(searchValue) ||
            position.includes(searchValue);

        const matchesRole =
            selectedRole === "all" || role === selectedRole;

        if (matchesSearch && matchesRole) {
            member.style.display = "block";
            visibleCount++;
        } else {
            member.style.display = "none";
        }
    });

    memberCount.textContent = visibleCount;
    emptyMessage.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterMembers);
roleFilter.addEventListener("change", filterMembers);

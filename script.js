
const jobSearch = document.getElementById("jobSearch");

jobSearch.addEventListener("submit", function(event) {
    event.preventDefault();

    const searchValue = document.getElementById("searchInput").value.trim();

    if (searchValue === "") {
        alert("Please enter a job title.");
    } else {
        alert("Searching for: " + searchValue);
    }
});

document.getElementById("talentSearch").addEventListener("click", function() {

    const work = document.getElementById("workType").value.trim();
    const position = document.getElementById("position").value.trim();

    if (work === "" || position === "") {
        alert("Please enter Type of Work and Position.");
    } else {
        alert("Searching talent for " + position + " (" + work + ")");
    }
});


document.querySelector(".demo-btn").addEventListener("click", function() {
    alert("Thank you for your interest! Demo request received.");
});

document.querySelector(".potential a").addEventListener("click", function() {
    alert("Explore all job categories.");
});

const apiUrl = "https://jsonplaceholder.typicode.com/users";

let users = [];
let currentPage = 1;
const usersPerPage = 3;

async function fetchUsers() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        users = await response.json();
        displayUsers();
        setupPagination();

    } catch (error) {
        document.getElementById("userContainer").innerHTML =
            "<p style='color:red;'>Failed to load data</p>";
    }
}
function displayUsers() {
    const container = document.getElementById("userContainer");
    container.innerHTML = "";

    const start = (currentPage - 1) * usersPerPage;
    const end = start + usersPerPage;
    const paginatedUsers = users.slice(start, end);

    paginatedUsers.forEach(user => {
        const div = document.createElement("div");
        div.classList.add("user-card");
        div.innerHTML = `
            <h3>${user.name}</h3>
            <p>Email: ${user.email}</p>
            <p>City: ${user.address.city}</p>
        `;
        container.appendChild(div);
    });
}
function setupPagination() {
    const pageCount = Math.ceil(users.length / usersPerPage);
    const paginationDiv = document.getElementById("pagination");
    paginationDiv.innerHTML = "";

    for (let i = 1; i <= pageCount; i++) {
        const btn = document.createElement("button");
        btn.innerText = i;

        btn.addEventListener("click", () => {
            currentPage = i;
            displayUsers();
        });

        paginationDiv.appendChild(btn);
    }
}
document.getElementById("search").addEventListener("input", function(e) {
    const value = e.target.value.toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(value)
    );

    const container = document.getElementById("userContainer");
    container.innerHTML = "";

    filteredUsers.forEach(user => {
        const div = document.createElement("div");
        div.classList.add("user-card");
        div.innerHTML = `
            <h3>${user.name}</h3>
            <p>Email: ${user.email}</p>
            <p>City: ${user.address.city}</p>
        `;
        container.appendChild(div);
    });
});

fetchUsers();

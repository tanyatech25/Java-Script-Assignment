const API_URL = "https://jsonplaceholder.typicode.com/users";

const loader = document.getElementById("loader");
const tableBody = document.getElementById("tableBody");
const refreshBtn = document.getElementById("refreshBtn");

async function fetchUsers() {
    loader.classList.remove("hidden");    
    tableBody.innerHTML = "";              

    try {
        const response = await fetch(API_URL);
        const users = await response.json();

        users.forEach(user => {
            const row = `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.address.city}</td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    } catch (error) {
        tableBody.innerHTML = `<tr><td colspan="3" style="color:red;">Error fetching data!</td></tr>`;
    }

    loader.classList.add("hidden");     
}

refreshBtn.addEventListener("click", fetchUsers);


fetchUsers();

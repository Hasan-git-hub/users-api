const api = 'https://randomuser.me/api';
const usersContainer = document.getElementById('users-container');
const loadUsersBtn = document.getElementById('load-users-btn');

async function fetchUsers() {
    try {
        const response = await fetch(`${api}/?results=10`);
        const data = await response.json();
        displayUsers(data.results);
    } catch (error) {
        console.error('Error fetching users:', error);
    }
}

function displayUsers(users) {
    usersContainer.innerHTML += '';
    users.forEach(user => {
        const userDiv = document.createElement('div');
        userDiv.classList.add('user-card');
        userDiv.innerHTML = `
            <img src="${user.picture.medium}" alt="${user.name.first} ${user.name.last}">
            <h2>${user.name.first} ${user.name.last}</h2>
            <p>Email: ${user.email}</p>
            <p>Location: ${user.location.city}, ${user.location.country}</p>
        `;
        usersContainer.appendChild(userDiv);
    });
}
loadUsersBtn.addEventListener('click', fetchUsers);
fetchUsers();


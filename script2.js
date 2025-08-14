const userContainer = document.getElementById('userContainer');
const reloadBtn = document.getElementById('reloadBtn');
const offlineBanner = document.getElementById('offlineBanner');

// Ping sound when back online
const pingSound = new Audio("https://www.soundjay.com/button/sounds/button-16.mp3");

function fetchUsers() {
    if (!navigator.onLine) {
        showOfflineBanner();
        userContainer.innerHTML = `<p style="color:red;">No internet connection.</p>`;
        return;
    }
    hideOfflineBanner();

    userContainer.innerHTML = "<p>Loading...</p>";

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) throw new Error(`HTTP Error! Status: ${response.status}`);
            return response.json();
        })
        .then(users => {
            userContainer.innerHTML = "";
            users.forEach((user, index) => {
                const card = document.createElement('div');
                card.classList.add('userCard');
                card.style.animationDelay = `${index * 0.1}s`; // delay for smooth stagger
                card.innerHTML = `
                    <h3>${user.name}</h3>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
                `;
                userContainer.appendChild(card);
            });
        })
        .catch(error => {
            userContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
        });
}

function showOfflineBanner() {
    offlineBanner.classList.add('show');
}

function hideOfflineBanner() {
    offlineBanner.classList.remove('show');
    setTimeout(() => offlineBanner.style.display = 'none', 400);
}

reloadBtn.addEventListener('click', fetchUsers);

window.addEventListener('offline', showOfflineBanner);
window.addEventListener('online', () => {
    hideOfflineBanner();
    fetchUsers();
    pingSound.play(); // Play ping when online
});

fetchUsers();

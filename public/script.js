const nameInput = document.getElementById('nameInput');
const saveBtn = document.getElementById('saveBtn');
const messageDiv = document.getElementById('message');
const errorDiv = document.getElementById('error');
const userList = document.getElementById('userList');

saveBtn.addEventListener('click', async () => {
    const name = nameInput.value;
    messageDiv.textContent = '';
    errorDiv.textContent = '';

    if (!name) {
        errorDiv.textContent = 'Please enter a name.';
        return;
    }

    try {
        const response = await fetch('/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name })
        });

        if (response.ok) {
            const newUser = await response.json();
            messageDiv.textContent = `Saved: ${newUser.name}`;
            nameInput.value = '';
            loadUsers();
        } else {
            const errorData = await response.json();
            errorDiv.textContent = `Error: ${errorData.error}`;
        }
    } catch (error) {
        errorDiv.textContent = 'Failed to connect to server.';
        console.error(error);
    }
});

async function loadUsers() {
    try {
        const response = await fetch('/api/users');
        if (response.ok) {
            const users = await response.json();
            userList.innerHTML = users.map(user => `<li>${user.name}</li>`).join('');
        }
    } catch (error) {
        console.error('Failed to load users', error);
    }
}

// Load users on start
loadUsers();

// Sample accounts (hardcoded for demo)
let accounts = [
    {
        id: 1,
        name: "ProGamer123",
        level: 75,
        skins: "Royal Pass skins, legendary items",
        price: 30,
        description: "High-level account with rare skins.",
        screenshots: [] // In a real app, this would be URLs
    },
    {
        id: 2,
        name: "NoobSlayer",
        level: 50,
        skins: "Basic skins",
        price: 15,
        description: "Good for beginners.",
        screenshots: []
    }
];

// Load accounts from localStorage if available
if (localStorage.getItem('accounts')) {
    accounts = JSON.parse(localStorage.getItem('accounts'));
}

// Function to display accounts
function displayAccounts(filteredAccounts = accounts) {
    const grid = document.getElementById('accounts-grid');
    grid.innerHTML = '';
    filteredAccounts.forEach(account => {
        const card = document.createElement('div');
        card.className = 'account-card';
        card.innerHTML = `
            <h3>${account.name}</h3>
            <p>Level: ${account.level}</p>
            <p>Skins: ${account.skins}</p>
            <p>Price: $${account.price}</p>
            <p>${account.description}</p>
            ${account.screenshots.length ? '<img src="' + account.screenshots[0] + '" alt="Screenshot">' : ''}
            <a href="https://wa.me/03113518428?text=I%20want%20to%20buy%20this%20account:%20${encodeURIComponent(account.name)}%20(Level%20${account.level},%20Price%20$${account.price})" class="whatsapp-btn">Buy on WhatsApp</a>
        `;
        grid.appendChild(card);
    });
}

// Initial display
displayAccounts();

// Handle posting new account
document.getElementById('post-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const newAccount = {
        id: Date.now(),
        name: document.getElementById('id-name').value,
        level: parseInt(document.getElementById('level').value),
        skins: document.getElementById('skins').value,
        price: parseInt(document.getElementById('price').value),
        description: document.getElementById('description').value,
        screenshots: [] // For demo, not handling file uploads properly in static site
    };
    accounts.push(newAccount);
    localStorage.setItem('accounts', JSON.stringify(accounts));
    displayAccounts();
    // Reset form
    e.target.reset();
});

// Handle filtering
document.getElementById('filter-btn').addEventListener('click', function() {
    const maxPrice = parseInt(document.getElementById('search-price').value) || Infinity;
    const minLevel = parseInt(document.getElementById('search-level').value) || 0;
    const filtered = accounts.filter(acc => acc.price <= maxPrice && acc.level >= minLevel);
    displayAccounts(filtered);
});
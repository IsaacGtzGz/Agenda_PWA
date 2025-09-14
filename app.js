const form = document.getElementById('contact-form');
const contactList = document.getElementById('contact-list');
let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

function renderContacts() {
    contactList.innerHTML = '';
    contacts.forEach((c, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${c.name} - ${c.phone} - ${c.email}</span>
            <button onclick="deleteContact(${i})"> ❌ </button>
        `;
        contactList.appendChild(li);
    });
}

function deleteContact(index) {
    contacts.splice(index, 1);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    renderContacts();
}


form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;

    contacts.push({ name, phone, email });
    localStorage.setItem('contacts', JSON.stringify(contacts));
    renderContacts();
    form.reset();
});

renderContacts();


if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(() => console.log("✅ Service Worker registrado"))
        .catch(err => console.error("❌ Error al registrar SW:", err));
}

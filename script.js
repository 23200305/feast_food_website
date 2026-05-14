let count = 0;
const cartCount = document.getElementById('cart-count');
const toast = document.getElementById('toast');
const orderBtn = document.querySelector('.btn-primary');

if (orderBtn) {
    orderBtn.addEventListener('click', () => {
        count++;
        cartCount.innerText = count;
        
        // Show Toast
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    });
}

const cards = document.querySelectorAll('.cat-card');
cards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('p').innerText;
        alert("Browsing " + category + " section!");
    });
});
/*
    Djn Store - Main Scripts
*/

document.addEventListener('DOMContentLoaded', () => {
    console.log('Djn Store ready.');

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mainNav.classList.toggle('open');
        });

        // Close menu when a nav link is clicked
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                mainNav.classList.remove('open');
            });
        });
    }

    // Inject Modal HTML into the body
    const modalHTML = `
        <div class="modal-overlay" id="buyModal">
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <div class="modal-icon">🤍</div>
                <h3 class="modal-title">يا هلا فيك!</h3>
                <p class="modal-text">
                    عجبك المنتج؟ وحاب تشتريه؟ <br>
                    حياك في سيرفرنا على ديسكورد، افتح تذكرة وابشر باللي يرضيك!
                </p>
                <a href="https://discord.gg/VFC2rStSQG" class="modal-btn" target="_blank">انضم للسيرفر الآن</a>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Modal Logic
    const modal = document.getElementById('buyModal');
    const closeModal = document.querySelector('.close-modal');
    const buyButtons = document.querySelectorAll('.buy-btn'); // Selects buttons from grid
    const heroBtn = document.querySelector('.hero-btn'); // If any hero button exists

    function openModal() {
        modal.classList.add('active');
    }

    function closeModalFunc() {
        modal.classList.remove('active');
    }

    // Event Listeners for Buy Buttons
    buyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    // Close Modal Events
    closeModal.addEventListener('click', closeModalFunc);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModalFunc();
        }
    });

    // Product Image Click -> Product Details Page
    const currentPage = window.location.pathname;
    let gameName = 'others';
    if (currentPage.includes('mm2')) gameName = 'mm2';
    else if (currentPage.includes('adopt')) gameName = 'adopt-me';

    document.querySelectorAll('.product-card').forEach(card => {
        const imgEl = card.querySelector('.product-image');
        if (imgEl) {
            imgEl.style.cursor = 'pointer';
            imgEl.addEventListener('click', () => {
                const name = card.querySelector('.product-info h3')?.textContent || '';
                const price = card.querySelector('.price')?.textContent || '';
                const img = card.querySelector('.product-image img')?.src || '';
                const params = new URLSearchParams({ name, price, img, game: gameName });
                window.location.href = 'product-details.html?' + params.toString();
            });
        }
    });
});

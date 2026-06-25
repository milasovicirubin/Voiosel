

const galleryImages = [
    // RÂNDUL 1
    { src: 'img/gallery/img1..jpg', category: 'arte', title: '🎨 Atelier de pictură' },
    { src: 'img/gallery/IMG2.jpg', category: 'arte', title: '🎨 Modelaj din lut' },
    { src: 'img/gallery/img3.jpg', category: 'sport', title: '⚽ Jocuri în aer liber' },

    // RÂNDUL 2
    { src: 'img/gallery/img4.jpg', category: 'sport', title: '🤸 Gimnastică' },
    { src: 'img/gallery/img5.jpg', category: 'natura', title: '🌿 Grădina copiilor' },
    { src: 'img/gallery/img6.jpg', category: 'natura', title: '🌱 Îngrijirea plantelor' },

    // RÂNDUL 3
    { src: 'img/gallery/img7.jpg', category: 'sarbatori', title: '🎄 Serbare de Crăciun' },
    { src: 'img/gallery/img8.jpg', category: 'sarbatori', title: '🌸 Mărțișoare' },
    { src: 'img/gallery/img9.jpg', category: 'arte', title: '🌟 Activitate specială' }
];



function renderGallery() {
    const container = document.getElementById('galleryContainer');
    if (!container) return;

    container.innerHTML = '';

    galleryImages.forEach((img, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6 gallery-item';
        col.setAttribute('data-category', img.category);

        col.innerHTML = `
            <img src="${img.src}" alt="${img.title}" class="img-fluid" data-index="${index}" onerror="this.src='https://placehold.co/600x400/66BB6A/white?text=${encodeURIComponent(img.title)}'">
            <div class="gallery-caption">${img.title}</div>
        `;

        container.appendChild(col);
    });

    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', function () {
            const src = this.getAttribute('src');
            const title = this.getAttribute('alt');
            openLightbox(src, title);
        });
    });
}

function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        }
    });
}

function openLightbox(src, title) {
    const img = document.getElementById('lightboxImage');
    const titleEl = document.getElementById('lightboxTitle');
    if (img && titleEl) {
        img.src = src;
        titleEl.textContent = title;
        const modal = new bootstrap.Modal(document.getElementById('lightboxModal'));
        modal.show();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => filterGallery(btn.getAttribute('data-filter')));
    });
});
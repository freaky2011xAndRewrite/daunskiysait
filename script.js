// Данные для галереи (используем надёжные картинки)
const imagesData = [
    { id: 1, src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&h=200&fit=crop", title: "Туманность", category: "space", description: "Красивая туманность в глубинах космоса", date: "10.05.2025", tags: ["космос", "туманность"] },
    { id: 2, src: "https://images.unsplash.com/photo-1614642264762-d0a3b8bf3700?w=300&h=200&fit=crop", title: "Звёздное небо", category: "space", description: "Миллиарды звёзд в ночном небе", date: "12.05.2025", tags: ["звёзды", "ночь"] },
    { id: 3, src: "https://images.unsplash.com/photo-1506703719100-f0b3c5c4f5d0?w=300&h=200&fit=crop", title: "Горы", category: "nature", description: "Величественные горные вершины", date: "15.05.2025", tags: ["горы", "природа"] },
    { id: 4, src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop", title: "Лес", category: "nature", description: "Густой лес в тумане", date: "18.05.2025", tags: ["лес", "природа"] },
    { id: 5, src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop", title: "Город ночью", category: "city", description: "Огни мегаполиса", date: "20.05.2025", tags: ["город", "ночь"] },
    { id: 6, src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=300&h=200&fit=crop", title: "Архитектура", category: "city", description: "Современные здания", date: "22.05.2025", tags: ["архитектура", "город"] },
    { id: 7, src: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300&h=200&fit=crop", title: "Млечный Путь", category: "space", description: "Наша галактика", date: "25.05.2025", tags: ["космос", "галактика"] }
];

let likesData = {};
let currentFilter = "all";
let currentView = "grid";

// Функция отрисовки галереи
function renderGallery() {
    const galleryContainer = document.getElementById("image-gallery");
    if (!galleryContainer) return;

    // Фильтрация
    let filtered = imagesData;
    if (currentFilter !== "all") {
        filtered = imagesData.filter(img => img.category === currentFilter);
    }

    // Обновление счётчика изображений
    document.getElementById("image-counter").innerText = filtered.length;

    // Генерация HTML
    let html = "";
    filtered.forEach(img => {
        const likes = likesData[img.id] || 0;
        html += `
            <article class="image-card" data-category="${img.category}" data-id="${img.id}">
                <div class="card-image">
                    <img src="${img.src}" alt="${img.title}" class="gallery-img" loading="lazy" onerror="this.src='https://placehold.co/300x200?text=Image+Not+Found'">
                    <div class="image-overlay">
                        <button class="like-btn" data-id="${img.id}">
                            <i class="far fa-heart"></i>
                            <span class="like-count">${likes}</span>
                        </button>
                        <button class="zoom-btn" onclick="alert('🔭 ${img.title}\\n${img.description}')">
                            <i class="fas fa-expand"></i>
                        </button>
                    </div>
                </div>
                <div class="card-content">
                    <h3 class="image-title">${img.title}</h3>
                    <p class="image-date"><i class="far fa-calendar"></i> ${img.date}</p>
                    <p class="image-description">${img.description}</p>
                    <div class="image-tags">
                        ${img.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </article>
        `;
    });

    galleryContainer.innerHTML = html;

    // Применить класс вида
    if (currentView === "list") {
        galleryContainer.classList.add("list-view");
    } else {
        galleryContainer.classList.remove("list-view");
    }

    attachLikeEvents();
    updateTotalLikes();
}

// Обновление общего количества лайков
function updateTotalLikes() {
    let total = 0;
    for (let id in likesData) {
        total += likesData[id];
    }
    const totalSpan = document.getElementById("total-likes");
    if (totalSpan) totalSpan.innerText = total;
}

// Обработчики лайков
function attachLikeEvents() {
    const likeBtns = document.querySelectorAll(".like-btn");
    likeBtns.forEach(btn => {
        btn.removeEventListener("click", likeClickHandler);
        btn.addEventListener("click", likeClickHandler);
    });
}

function likeClickHandler(e) {
    e.stopPropagation();
    const btn = e.currentTarget;
    const id = parseInt(btn.getAttribute("data-id"));
    const likesSpan = btn.querySelector(".like-count");
    let current = likesData[id] || 0;
    const wasLiked = btn.classList.contains("liked");

    if (!wasLiked) {
        current++;
        btn.classList.add("liked");
        btn.querySelector("i").classList.remove("far");
        btn.querySelector("i").classList.add("fas");
    } else {
        current--;
        btn.classList.remove("liked");
        btn.querySelector("i").classList.remove("fas");
        btn.querySelector("i").classList.add("far");
    }
    likesData[id] = current;
    likesSpan.innerText = current;
    updateTotalLikes();

    // Анимация
    btn.style.transform = "scale(1.2)";
    setTimeout(() => { btn.style.transform = "scale(1)"; }, 200);
}

// Инициализация фильтров и переключения вида
function initFiltersAndViews() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.getAttribute("data-filter");
            renderGallery();
        });
    });

    const gridBtn = document.getElementById("grid-view");
    const listBtn = document.getElementById("list-view");
    if (gridBtn && listBtn) {
        gridBtn.addEventListener("click", () => {
            currentView = "grid";
            gridBtn.classList.add("active");
            listBtn.classList.remove("active");
            renderGallery();
        });
        listBtn.addEventListener("click", () => {
            currentView = "list";
            listBtn.classList.add("active");
            gridBtn.classList.remove("active");
            renderGallery();
        });
    }
}

// Загрузка страницы
document.addEventListener("DOMContentLoaded", () => {
    console.log("Галерея загружена, инициализация...");
    imagesData.forEach(img => { if (likesData[img.id] === undefined) likesData[img.id] = 0; });
    renderGallery();
    initFiltersAndViews();
    console.log("✅ JavaScript работает корректно, картинки загружаются с Unsplash");
});
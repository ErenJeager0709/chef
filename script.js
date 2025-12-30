// Datos para la aplicación
const appData = {
    // Especialidades
    specialties: [
        {
            id: 1,
            name: "Tartar de Atún con Aguacate",
            description: "Atún de aleta amarilla marinado en salsa de soja y jengibre, servido con aguacate hass y chips de camote.",
            image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "entradas",
            difficulty: "media",
            time: "20 min",
            tags: ["Mariscos", "Fusión", "Gourmet"]
        },
        {
            id: 2,
            name: "Mole Negro Oaxaqueño Moderno",
            description: "Reinterpretación del clásico mole con más de 30 ingredientes, servido con pollo orgánico.",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "principales",
            difficulty: "alta",
            time: "4 horas",
            tags: ["Mexicana", "Tradicional"]
        },
        {
            id: 3,
            name: "Volcán de Chocolate",
            description: "Postre de chocolate con corazón líquido, servido con helado artesanal de vainilla.",
            image: "https://resizer.glanacion.com/resizer/v2/volcan-de-chocolate-con-CXHOG765K5GLJDTPXZ2FANTOHY.jpg?auth=9270572bbe0cfd089cda435b7255970994f2515fb6195c0399e2afb5faae12ad&width=768&height=579&quality=70&smart=true",
            category: "postres",
            difficulty: "media",
            time: "30 min",
            tags: ["Postre", "Chocolate", "Gourmet"]
        },
        {
            id: 4,
            name: "Carpaccio de Res",
            description: "Finas láminas de res con parmesano, rúcula y aceite de trufa.",
            image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "entradas",
            difficulty: "baja",
            time: "15 min",
            tags: ["Carnes", "Italiana"]
        },
        {
            id: 5,
            name: "Risotto de Hongos Silvestres",
            description: "Arroz arborio cremoso con hongos silvestres y parmesano reggiano.",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "principales",
            difficulty: "media",
            time: "45 min",
            tags: ["Italiana", "Vegetariana"]
        },
        {
            id: 6,
            name: "Coctel de Frutas Tropicales",
            description: "Mezcla de frutas tropicales con hierbabuena y jugo de limón.",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "bebidas",
            difficulty: "baja",
            time: "10 min",
            tags: ["Bebida", "Refrescante"]
        }
    ],

    // Galería
    gallery: [
        {
            id: 1,
            title: "Tartar de Atún",
            description: "Platillo de firma con atún fresco",
            image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "entradas",
            tags: ["Mariscos", "Fusión"]
        },
        {
            id: 2,
            title: "Mole Negro",
            description: "Tradición oaxaqueña reinventada",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "principales",
            tags: ["Mexicana", "Tradicional"]
        },
        {
            id: 3,
            title: "Volcán de Chocolate",
            description: "Postre clásico con toque moderno",
            image: "https://resizer.glanacion.com/resizer/v2/volcan-de-chocolate-con-CXHOG765K5GLJDTPXZ2FANTOHY.jpg?auth=9270572bbe0cfd089cda435b7255970994f2515fb6195c0399e2afb5faae12ad&width=768&height=579&quality=70&smart=true",
            category: "postres",
            tags: ["Postre", "Chocolate"]
        },
        {
            id: 4,
            title: "Carpaccio de Res",
            description: "Delicada presentación italiana",
            image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "entradas",
            tags: ["Carnes", "Italiana"]
        },
        {
            id: 5,
            title: "Pasta Fresca",
            description: "Pasta artesanal con salsa de tomate",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "principales",
            tags: ["Italiana", "Pasta"]
        },
        {
            id: 6,
            title: "Tiramisú",
            description: "Postre italiano clásico",
            image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "postres",
            tags: ["Postre", "Italiana"]
        },
        {
            id: 7,
            title: "Coctel Tropical",
            description: "Bebida refrescante con frutas",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "bebidas",
            tags: ["Bebida", "Frutas"]
        },
        {
            id: 8,
            title: "Ensalada César",
            description: "Clásica ensalada con aderezo especial",
            image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            category: "entradas",
            tags: ["Ensalada", "Clásica"]
        }
    ],

    // Experiencia
    experience: [
        {
            year: "2020 - Presente",
            position: "Chef Ejecutiva & Propietaria",
            company: "Restaurante 'Sabores de Autor'",
            location: "Ciudad de México",
            description: "Dirección de cocina, creación de menús estacionales, gestión de equipo de 12 personas."
        },
        {
            year: "2016 - 2020",
            position: "Sous Chef",
            company: "Restaurante 'Pujol'",
            location: "Ciudad de México",
            description: "Trabajo bajo la dirección del Chef Enrique Olvera, especializándome en cocina mexicana contemporánea."
        },
        {
            year: "2013 - 2016",
            position: "Chef de Partie",
            company: "Restaurante 'El Celler de Can Roca'",
            location: "Girona, España",
            description: "Formación en técnicas avanzadas de cocina molecular y pastelería moderna."
        },
        {
            year: "2010 - 2013",
            position: "Estudiante & Practicante",
            company: "Le Cordon Bleu",
            location: "París, Francia",
            description: "Diploma en Gastronomía Francesa y Arte Culinario. Especialización en saucier."
        }
    ]
};

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Cargar datos iniciales
    loadSpecialties();
    loadGallery();
    loadExperience();
    
    // Configurar navegación
    setupNavigation();
    
    // Configurar formulario de contacto
    setupContactForm();
    
    // Configurar botón "Ver especialidades"
    document.getElementById('viewSpecialties')?.addEventListener('click', function() {
        showSection('especialidades');
    });
    
    // Configurar búsqueda en galería
    const searchInput = document.getElementById('gallerySearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterGallery(this.value);
        });
    }
    
    // Configurar modal
    setupModal();
});

// ===== FUNCIONES DE NAVEGACIÓN =====
function setupNavigation() {
    const menuLinks = document.querySelectorAll('.menu-link');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Obtener la sección a mostrar
            const sectionId = this.getAttribute('data-content');
            
            // Cambiar sección activa
            showSection(sectionId);
            
            // Actualizar menú activo
            menuLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar la sección seleccionada
    const targetSection = document.getElementById(`content-${sectionId}`);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Si es la galería, asegurarse de que esté filtrada correctamente
        if (sectionId === 'platillos') {
            filterGallery();
        }
    }
}

// ===== FUNCIONES DE CARGA DE DATOS =====
function loadSpecialties() {
    const specialtiesGrid = document.querySelector('.specialties-grid');
    if (!specialtiesGrid) return;
    
    // Filtrar especialidades (excluyendo la principal que ya está en el HTML)
    const otherSpecialties = appData.specialties.filter(s => s.id !== 1);
    
    specialtiesGrid.innerHTML = otherSpecialties.map(specialty => `
        <div class="specialty-card" data-category="${specialty.category}">
            <div class="specialty-image">
                <img src="${specialty.image}" alt="${specialty.name}">
            </div>
            <div class="specialty-content">
                <h4>${specialty.name}</h4>
                <p>${specialty.description}</p>
                <div class="specialty-details">
                    <div class="detail">
                        <i class="fas fa-clock"></i>
                        <span>${specialty.time}</span>
                    </div>
                    <div class="detail">
                        <i class="fas fa-fire"></i>
                        <span>${specialty.difficulty}</span>
                    </div>
                </div>
                <div class="specialty-tags">
                    ${specialty.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function loadGallery() {
    const galleryContainer = document.querySelector('.gallery-container');
    if (!galleryContainer) return;
    
    galleryContainer.innerHTML = appData.gallery.map(item => `
        <div class="gallery-item" data-category="${item.category}" data-title="${item.title.toLowerCase()}">
            <img src="${item.image}" alt="${item.title}">
            <div class="gallery-overlay">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="gallery-tags">
                    ${item.tags.map(tag => `<span>${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    // Agregar eventos a los items de la galería
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const title = this.getAttribute('data-title');
            const category = this.getAttribute('data-category');
            
            openModal(imgSrc, title, category);
        });
    });
}

function loadExperience() {
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;
    
    timeline.innerHTML = appData.experience.map(exp => `
        <div class="timeline-item">
            <div class="timeline-year">${exp.year}</div>
            <div class="timeline-content">
                <h3>${exp.position}</h3>
                <h4>${exp.company} - ${exp.location}</h4>
                <p>${exp.description}</p>
            </div>
        </div>
    `).join('');
}

// ===== FUNCIONES DE FILTRADO =====
function filterGallery(searchTerm = '') {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Determinar filtro activo
    let activeFilter = 'all';
    filterBtns.forEach(btn => {
        if (btn.classList.contains('active')) {
            activeFilter = btn.getAttribute('data-filter');
        }
    });
    
    // Aplicar filtros
    galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        const title = item.getAttribute('data-title');
        
        const matchesCategory = activeFilter === 'all' || category === activeFilter;
        const matchesSearch = searchTerm === '' || title.includes(searchTerm.toLowerCase());
        
        if (matchesCategory && matchesSearch) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
    
    // Configurar eventos de filtro
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Aplicar filtro
            filterGallery(searchTerm);
        });
    });
}

// ===== FORMULARIO DE CONTACTO =====
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar formulario
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;
        
        if (!name || !email || !service || !message) {
            alert('Por favor, completa todos los campos obligatorios.');
            return;
        }
        
        // Aquí normalmente enviarías el formulario a un servidor
        // Por ahora solo mostramos un mensaje de éxito
        alert(`¡Gracias ${name}! Tu mensaje ha sido enviado. Me pondré en contacto contigo pronto.`);
        
        // Resetear formulario
        contactForm.reset();
    });
}

// ===== MODAL DE IMAGEN =====
function setupModal() {
    const modal = document.getElementById('imageModal');
    const closeModal = document.querySelector('.close-modal');
    
    if (!modal || !closeModal) return;
    
    // Cerrar modal al hacer clic en la X
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Cerrar modal al hacer clic fuera de la imagen
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Cerrar con tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modal.style.display = 'none';
        }
    });
}

function openModal(imageSrc, title, category) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    
    if (!modal || !modalImage || !modalTitle) return;
    
    // Configurar contenido del modal
    modalImage.src = imageSrc;
    modalTitle.textContent = title;
    
    // Mostrar modal
    modal.style.display = 'flex';
}

// ===== FUNCIONES ADICIONALES =====
function updateChefInfo(name, title, description) {
    const nameElement = document.querySelector('.chef-name');
    const titleElement = document.querySelector('.chef-title');
    const descElement = document.querySelector('.chef-description');
    
    if (nameElement) nameElement.innerHTML = `Chef <span class="highlight">${name}</span>`;
    if (titleElement) titleElement.textContent = title;
    if (descElement) descElement.innerHTML = description;
}
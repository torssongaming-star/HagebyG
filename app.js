// Hagebygrillen - Interactive Application Script

// 1. Menu Database
const MENU_DATA = [
    // Pizzor
    {
        id: 'p1',
        name: 'Margherita',
        category: 'pizzor',
        price: 95,
        ingredients: 'Färsk tomatsås, krämig ost, oregano.',
        tags: ['vegetarisk'],
        allergens: ['Gluten', 'Laktos'],
        image: 'assets/margherita.jpg'
    },
    {
        id: 'p2',
        name: 'Vesuvio',
        category: 'pizzor',
        price: 100,
        ingredients: 'Färsk tomatsås, ost, rökt skinka.',
        tags: [],
        allergens: ['Gluten', 'Laktos'],
        image: 'assets/vesuvio.jpg'
    },
    {
        id: 'p3',
        name: 'Capricciosa',
        category: 'pizzor',
        price: 105,
        ingredients: 'Färsk tomatsås, ost, rökt skinka, färska champinjoner.',
        tags: [],
        allergens: ['Gluten', 'Laktos'],
        image: 'assets/capricciosa.jpg'
    },
    {
        id: 'p4',
        name: 'Hawaii',
        category: 'pizzor',
        price: 105,
        ingredients: 'Färsk tomatsås, ost, rökt skinka, söt ananas.',
        tags: [],
        allergens: ['Gluten', 'Laktos'],
        image: 'assets/hawaii.jpg'
    },
    {
        id: 'p5',
        name: 'Quattro Stagioni',
        category: 'pizzor',
        price: 120,
        ingredients: 'Rökt skinka, färska champinjoner, handskalade räkor, blåmusslor, kronärtskocka, kalamataoliver.',
        tags: ['kockensval'],
        allergens: ['Gluten', 'Laktos', 'Skaldjur'],
        image: 'assets/quattro.jpg'
    },
    
    // Kebab & Gyros
    {
        id: 'k1',
        name: 'Kebabpizza Special',
        category: 'kebab-gyros',
        price: 115,
        ingredients: 'Färsk tomatsås, ost, lök, feferoni, strimlad kebabkött, färska tomater, hemgjord mild kebabsås.',
        tags: ['populär'],
        allergens: ['Gluten', 'Laktos'],
        image: 'assets/kebabpizza.jpg'
    },
    {
        id: 'k2',
        name: 'Gyros Tallrik',
        category: 'kebab-gyros',
        price: 120,
        ingredients: 'Finstrimlat gyroskött (fläsk), krispiga strips (eller ris), isbergssallad, färsk gurka, tomat, feferoni, krämig vitlökssås.',
        tags: ['populär'],
        allergens: ['Laktos'],
        image: 'assets/gyrostallrik.jpg'
    },
    {
        id: 'k3',
        name: 'Kebabrulle (Hembakat Bröd)',
        category: 'kebab-gyros',
        price: 110,
        ingredients: 'Ugnsbakat tunnbröd fyllt med kebabkött, isbergssallad, lök, tomat, gurka och valfri kebabsås.',
        tags: ['kockensval'],
        allergens: ['Gluten'],
        image: 'assets/kebabrulle.jpg'
    },
    {
        id: 'k4',
        name: 'Vikingbåt (Halvinbakad)',
        category: 'kebab-gyros',
        price: 120,
        ingredients: 'Båtformad pizza med kebabkött, isbergssallad, lök, feferoni och mild kebabsås ringlad ovanpå efter gräddning.',
        tags: [],
        allergens: ['Gluten', 'Laktos'],
        image: 'assets/viking.jpg'
    },

    // Specialpizzor
    {
        id: 's1',
        name: 'Hageby Special',
        category: 'specialpizzor',
        price: 130,
        ingredients: 'Tomatsås, ost, mör oxfilé, färska champinjoner, lök, tomater, toppad med krämig bearnaisesås.',
        tags: ['kockensval', 'populär'],
        allergens: ['Gluten', 'Laktos', 'Ägg'],
        image: 'assets/hageby_special.jpg'
    },
    {
        id: 's2',
        name: 'Mirum Inferno',
        category: 'specialpizzor',
        price: 125,
        ingredients: 'Tomatsås, ost, kryddig salami, jalapeños, färsk chili, lök och cayennepeppar.',
        tags: ['stark'],
        allergens: ['Gluten', 'Laktos'],
        image: 'assets/inferno.jpg'
    },

    // Grillat
    {
        id: 'g1',
        name: 'Hamburgare 150g Tallrik',
        category: 'grillat',
        price: 105,
        ingredients: 'Grillad nötköttsburgare, briochebröd, krispig sallad, skivad tomat, rödlök, saltgurka, hamburgersås och gyllene pommes.',
        tags: ['populär'],
        allergens: ['Gluten', 'Senap', 'Ägg'],
        image: 'assets/burger150.jpg'
    },
    {
        id: 'g2',
        name: 'Klassisk Lövbit',
        category: 'grillat',
        price: 125,
        ingredients: 'Mör bankad lövbit, serveras med kryddsmör, pommes frites, bearnaisesås och en fräsch sidosallad.',
        tags: [],
        allergens: ['Laktos', 'Ägg'],
        image: 'assets/lovbit.jpg'
    },

    // Sallad & Pasta
    {
        id: 'sp1',
        name: 'Kebabsallad',
        category: 'sallad-pasta',
        price: 110,
        ingredients: 'Krispig isbergssallad, lök, tomat, gurka, feferoni, kebabkött, valfri sås och nybakat bröd.',
        tags: ['vegetarisk-alt'],
        allergens: ['Gluten', 'Laktos'],
        image: 'assets/kebabsallad.jpg'
    },
    {
        id: 'sp2',
        name: 'Pasta Carbonara',
        category: 'sallad-pasta',
        price: 115,
        ingredients: 'Krämig pastasås med rökt bacon, lök, svartpeppar, grädde, äggula och riven parmesan.',
        tags: [],
        allergens: ['Gluten', 'Laktos', 'Ägg'],
        image: 'assets/carbonara.jpg'
    },

    // Dryck & Extra
    {
        id: 'd1',
        name: 'Läsk 33cl',
        category: 'dryck',
        price: 25,
        ingredients: 'Välj mellan Coca-Cola, Fanta, Sprite, Loka eller Trocadero.',
        tags: [],
        allergens: [],
        image: 'assets/cola.jpg'
    },
    {
        id: 'd2',
        name: 'Pommes Frites Tallrik',
        category: 'dryck',
        price: 45,
        ingredients: 'En stor portion av våra krispiga, perfekt saltade pommes frites. Välj till dippsås.',
        tags: ['vegetarisk'],
        allergens: [],
        image: 'assets/pommes.jpg'
    }
];

// 2. Application State
const state = {
    currentCategory: 'alla',
    searchQuery: '',
    pizzaBuilder: {
        crust: 'standard', // standard, glutenfri, pan
        sauce: 'tomato', // tomato, none, bearnaise
        cheese: true, // true, false
        toppings: [] // skinka, kebabstrimlor, champinjoner, lök, oliver, ananas, jalapenos
    }
};

// Pricing rules for builder
const BUILDER_PRICES = {
    crust: {
        standard: 0,
        glutenfri: 20,
        pan: 15
    },
    sauce: {
        tomato: 0,
        none: 0,
        bearnaise: 10
    },
    cheese: {
        true: 0,
        double: 15,
        vegan: 15
    },
    toppings: {
        skinka: 12,
        kebabstrimlor: 15,
        champinjoner: 10,
        lök: 8,
        oliver: 8,
        ananas: 10,
        jalapenos: 10
    }
};

// 3. Document Ready
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMenu();
    initPizzaBuilder();
    initContactForm();
});

// 4. Navigation & UI Core
function initNavigation() {
    const header = document.querySelector('header');
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        highlightActiveSection();
    });

    // Mobile Hamburger
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        burger.classList.toggle('toggle');
    });

    // Close menu when clicking nav item
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            burger.classList.remove('toggle');
        });
    });

    // Handle Active Menu Highlight based on scroll
    function highlightActiveSection() {
        const scrollPos = window.scrollY + 150;
        const sections = document.querySelectorAll('section, footer');
        
        sections.forEach(section => {
            if (section.id) {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                if (scrollPos >= top && scrollPos < top + height) {
                    navLinksItems.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${section.id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }
}

// 5. Digital Menu Implementation
function initMenu() {
    const menuGrid = document.getElementById('menu-grid');
    const searchInput = document.getElementById('menu-search-input');
    const tabButtons = document.querySelectorAll('.tab-btn');

    // Initial render
    renderMenu();

    // Category Filter tabs
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentCategory = btn.dataset.category;
            renderMenu();
        });
    });

    // Realtime Search
    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        renderMenu();
    });
}

function renderMenu() {
    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';

    // Filter items based on current category and search query
    const filteredItems = MENU_DATA.filter(item => {
        const matchesCategory = state.currentCategory === 'alla' || item.category === state.currentCategory;
        const matchesSearch = item.name.toLowerCase().includes(state.searchQuery) || 
                              item.ingredients.toLowerCase().includes(state.searchQuery);
        return matchesCategory && matchesSearch;
    });

    // Render items
    if (filteredItems.length === 0) {
        menuGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 15px; color: var(--primary-blue);"></i>
                <p style="font-size: 1.2rem; font-family: var(--font-heading);">Inga rätter matchade din sökning.</p>
                <p style="font-size: 0.95rem;">Prova att söka efter ingredienser som "kebab" eller "ananas".</p>
            </div>
        `;
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.setAttribute('data-id', item.id);
        
        // Generate badge HTML
        let badgesHtml = '';
        item.tags.forEach(tag => {
            if (tag === 'populär') {
                badgesHtml += `<span class="badge badge-popular"><i class="fas fa-fire"></i> Mest populär</span>`;
            } else if (tag === 'kockensval') {
                badgesHtml += `<span class="badge badge-chef"><i class="fas fa-award"></i> Kockens Val</span>`;
            } else if (tag === 'vegetarisk') {
                badgesHtml += `<span class="badge badge-vegan"><i class="fas fa-leaf"></i> Vegetarisk</span>`;
            } else if (tag === 'vegetarisk-alt') {
                badgesHtml += `<span class="badge badge-vegan"><i class="fas fa-leaf"></i> Veg-Alternativ</span>`;
            } else if (tag === 'stark') {
                badgesHtml += `<span class="badge badge-spicy"><i class="fas fa-pepper-hot"></i> Stark!</span>`;
            }
        });

        // Generate allergens HTML
        let allergensHtml = '';
        item.allergens.forEach(allergen => {
            allergensHtml += `<span class="allergen-tag">${allergen}</span>`;
        });

        card.innerHTML = `
            <div class="card-img-wrapper">
                <div class="card-badges">${badgesHtml}</div>
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60'">
            </div>
            <div class="card-content">
                <div class="card-header-info">
                    <h4>${item.name}</h4>
                    <span class="card-price">${item.price} kr</span>
                </div>
                <p>${item.ingredients}</p>
                <div class="card-footer">
                    <div class="card-allergens">${allergensHtml}</div>
                    <div class="card-action-btn" onclick="quickOrder('${item.name}')" title="Beställ ${item.name}">
                        <i class="fas fa-phone-alt"></i>
                    </div>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

function quickOrder(itemName) {
    showToast(`Bra val! Ring oss på 011-14 12 13 för att beställa ${itemName}.`);
}

// 6. Custom Pizza Builder Constructor
function initPizzaBuilder() {
    const builderForm = document.getElementById('pizza-builder-form');
    if (!builderForm) return;

    // Attach Change Events to Radios & Checkboxes
    const inputs = builderForm.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('change', (e) => {
            updateBuilderState(e.target);
            calculatePizzaPrice();
            renderPizzaToppings();
        });
    });

    // Direct Checkbox Item click handler (visual styling)
    const checkboxes = builderForm.querySelectorAll('.checkbox-item input');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            const container = cb.closest('.checkbox-item');
            if (cb.checked) {
                container.classList.add('checked');
            } else {
                container.classList.remove('checked');
            }
        });
    });

    // Crust/Cheese Radio visual selection class
    const radios = builderForm.querySelectorAll('input[type="radio"]');
    radios.forEach(radio => {
        radio.addEventListener('change', () => {
            const name = radio.name;
            const parentCards = builderForm.querySelectorAll(`.radio-card input[name="${name}"]`);
            parentCards.forEach(pc => {
                pc.closest('.radio-card').classList.remove('selected');
            });
            if (radio.checked) {
                radio.closest('.radio-card').classList.add('selected');
            }
        });
    });

    // Initial load
    calculatePizzaPrice();
}

function updateBuilderState(element) {
    const name = element.name;
    const value = element.value;

    if (element.type === 'radio') {
        if (name === 'crust') {
            state.pizzaBuilder.crust = value;
        } else if (name === 'sauce') {
            state.pizzaBuilder.sauce = value;
            // Visual feedback on visualizer
            const sauceEl = document.getElementById('visual-sauce');
            sauceEl.className = 'pizza-sauce';
            if (value !== 'none') {
                sauceEl.classList.add(value);
            }
        } else if (name === 'cheese') {
            state.pizzaBuilder.cheese = value;
            // Visual feedback
            const cheeseEl = document.getElementById('visual-cheese');
            cheeseEl.className = 'pizza-cheese';
            if (value !== 'false') {
                cheeseEl.classList.add('active');
            }
        }
    } else if (element.type === 'checkbox') {
        if (element.checked) {
            if (!state.pizzaBuilder.toppings.includes(value)) {
                state.pizzaBuilder.toppings.push(value);
            }
        } else {
            state.pizzaBuilder.toppings = state.pizzaBuilder.toppings.filter(t => t !== value);
        }
    }
}

function calculatePizzaPrice() {
    let totalPrice = 95; // Base price for standard Margherita

    // Add crust cost
    totalPrice += BUILDER_PRICES.crust[state.pizzaBuilder.crust];

    // Add sauce cost
    totalPrice += BUILDER_PRICES.sauce[state.pizzaBuilder.sauce];

    // Add cheese cost
    if (state.pizzaBuilder.cheese === 'double' || state.pizzaBuilder.cheese === 'vegan') {
        totalPrice += BUILDER_PRICES.cheese[state.pizzaBuilder.cheese];
    }

    // Add toppings cost
    state.pizzaBuilder.toppings.forEach(topping => {
        totalPrice += BUILDER_PRICES.toppings[topping];
    });

    // Update Price UI
    document.getElementById('builder-total-price').textContent = totalPrice + ' kr';

    // Update Ingredients list summary text
    const summaryIngredients = document.getElementById('builder-summary-ingredients');
    let summaryText = 'Klassisk botten, tomatsås, ost';

    if (state.pizzaBuilder.crust !== 'standard') {
        summaryText = summaryText.replace('Klassisk botten', state.pizzaBuilder.crust === 'glutenfri' ? 'Glutenfri botten' : 'Pan-pizza botten');
    }
    if (state.pizzaBuilder.sauce !== 'tomato') {
        summaryText = summaryText.replace('tomatsås', state.pizzaBuilder.sauce === 'none' ? 'ingen sås' : 'bearnaisesås');
    }
    if (state.pizzaBuilder.cheese !== 'true') {
        summaryText = summaryText.replace('ost', state.pizzaBuilder.cheese === 'false' ? 'ingen ost' : state.pizzaBuilder.cheese === 'double' ? 'dubbelost' : 'vegansk ost');
    }

    if (state.pizzaBuilder.toppings.length > 0) {
        // Capitalize toppings
        const toppingStrings = state.pizzaBuilder.toppings.map(t => {
            if (t === 'skinka') return 'rökt skinka';
            if (t === 'kebabstrimlor') return 'kebabkött';
            if (t === 'champinjoner') return 'champinjoner';
            if (t === 'lök') return 'lök';
            if (t === 'oliver') return 'oliver';
            if (t === 'ananas') return 'ananas';
            if (t === 'jalapenos') return 'jalapeños';
            return t;
        });
        summaryText += ' + ' + toppingStrings.join(', ');
    }

    summaryIngredients.textContent = summaryText + '.';
}

function renderPizzaToppings() {
    const cheeseLayer = document.getElementById('visual-cheese');
    
    // Clear existing toppings
    const existingToppings = cheeseLayer.querySelectorAll('.topping-element');
    existingToppings.forEach(el => el.remove());

    // Generate toppings visually
    state.pizzaBuilder.toppings.forEach(topping => {
        // Create 8-12 floating toppings per selection for a full visual
        const count = topping === 'kebabstrimlor' || topping === 'skinka' ? 10 : 8;
        
        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.className = `topping-element ${topping}`;
            
            // Distribute mathematically inside circular pizza boundaries (radius 100px)
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 85; // keep inside the inner border
            
            const x = Math.cos(angle) * distance + 105; // offset center
            const y = Math.sin(angle) * distance + 105; // offset center
            
            el.style.left = `${x}px`;
            el.style.top = `${y}px`;
            el.style.setProperty('--rot', `${Math.random() * 360}deg`);
            
            cheeseLayer.appendChild(el);
        }
    });
}

function orderCustomPizza() {
    const priceText = document.getElementById('builder-total-price').textContent;
    const ingredientsText = document.getElementById('builder-summary-ingredients').textContent;
    showToast(`Ditt mästerverk är klart! Ring oss på 011-14 12 13 och beställ "Egen Pizza" (${ingredientsText}) för ${priceText}.`);
}

// 7. Contact Form & Toast Utilities
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic inputs check
        const name = document.getElementById('form-name').value.trim();
        const phone = document.getElementById('form-phone').value.trim();
        const message = document.getElementById('form-message').value.trim();

        if (name === '' || phone === '' || message === '') {
            showToast('Vänligen fyll i alla obligatoriska fält (Namn, Telefon och Meddelande).', 'error');
            return;
        }

        // Show successful sending animations
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Skickar...';

        setTimeout(() => {
            showToast('Tack! Ditt meddelande har skickats. Vi hör av oss så snart som möjligt.');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
            // Reset visual states in custom pizza builder
            const checkboxes = contactForm.querySelectorAll('.checkbox-item');
            checkboxes.forEach(cb => cb.classList.remove('checked'));
        }, 1500);
    });
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');

    // Update styling based on type
    if (type === 'success') {
        toast.style.borderLeftColor = 'var(--success)';
        toastIcon.className = 'fas fa-check-circle';
        toastIcon.style.color = 'var(--success)';
    } else {
        toast.style.borderLeftColor = 'var(--accent-orange)';
        toastIcon.className = 'fas fa-exclamation-triangle';
        toastIcon.style.color = 'var(--accent-orange)';
    }

    toastMessage.textContent = message;
    toast.classList.add('show');

    // Hide toast after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
}

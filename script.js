    const SVG_ARTWORKS = {
      headphones: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 66V56C24 36.1177 40.1177 20 60 20C79.8823 20 96 36.1177 96 56V66" stroke="white" stroke-width="7" stroke-linecap="round"/>
          <path d="M32 54V48C32 34.7452 44.536 24 60 24C75.464 24 88 34.7452 88 48V54" stroke="rgba(255,255,255,0.4)" stroke-width="3" stroke-linecap="round"/>
          <rect x="16" y="54" width="18" height="36" rx="9" fill="white"/>
          <rect x="86" y="54" width="18" height="36" rx="9" fill="white"/>
          <rect x="21" y="60" width="8" height="24" rx="4" fill="#6366f1"/>
          <rect x="91" y="60" width="8" height="24" rx="4" fill="#6366f1"/>
        </svg>`,
      keyboard: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="34" width="96" height="52" rx="10" fill="rgba(255,255,255,0.16)" stroke="white" stroke-width="3.5"/>
          <rect x="20" y="43" width="12" height="10" rx="2.5" fill="white"/>
          <rect x="36" y="43" width="12" height="10" rx="2.5" fill="white"/>
          <rect x="52" y="43" width="12" height="10" rx="2.5" fill="white"/>
          <rect x="68" y="43" width="12" height="10" rx="2.5" fill="white"/>
          <rect x="84" y="43" width="16" height="10" rx="2.5" fill="#818cf8"/>
          <rect x="20" y="57" width="16" height="10" rx="2.5" fill="white"/>
          <rect x="40" y="57" width="12" height="10" rx="2.5" fill="white"/>
          <rect x="56" y="57" width="12" height="10" rx="2.5" fill="white"/>
          <rect x="72" y="57" width="12" height="10" rx="2.5" fill="white"/>
          <rect x="88" y="57" width="12" height="10" rx="2.5" fill="white"/>
          <rect x="20" y="71" width="14" height="8" rx="2.5" fill="white"/>
          <rect x="38" y="71" width="42" height="8" rx="2.5" fill="white"/>
          <rect x="84" y="71" width="16" height="8" rx="2.5" fill="#34d399"/>
        </svg>`,
      charger: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="94" rx="34" ry="8" fill="rgba(255,255,255,0.28)" stroke="white" stroke-width="2.5"/>
          <path d="M60 92V56" stroke="white" stroke-width="6" stroke-linecap="round"/>
          <circle cx="60" cy="44" r="24" fill="rgba(255,255,255,0.18)" stroke="white" stroke-width="4"/>
          <circle cx="60" cy="44" r="14" stroke="#34d399" stroke-width="2.5" stroke-dasharray="4 3"/>
          <path d="M62 36L55 45H61L58 53L65 44H59L62 36Z" fill="white"/>
        </svg>`,
      digital: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="24" width="80" height="58" rx="10" fill="rgba(255,255,255,0.16)" stroke="white" stroke-width="3.5"/>
          <circle cx="33" cy="35" r="3" fill="#f43f5e"/>
          <circle cx="43" cy="35" r="3" fill="#fbbf24"/>
          <circle cx="53" cy="35" r="3" fill="#34d399"/>
          <rect x="30" y="45" width="28" height="26" rx="5" fill="white"/>
          <rect x="64" y="45" width="26" height="11" rx="4" fill="#c084fc"/>
          <rect x="64" y="60" width="26" height="11" rx="4" fill="rgba(255,255,255,0.65)"/>
          <path d="M44 94H76" stroke="white" stroke-width="4" stroke-linecap="round"/>
        </svg>`,
      lightbar: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 46L60 88L98 46H22Z" fill="url(#beamGrad)" opacity="0.55"/>
          <rect x="16" y="38" width="88" height="10" rx="5" fill="white"/>
          <rect x="50" y="32" width="20" height="8" rx="3" fill="#94a3b8"/>
          <circle cx="60" cy="92" r="10" fill="rgba(255,255,255,0.22)" stroke="white" stroke-width="2.5"/>
          <defs>
            <linearGradient id="beamGrad" x1="60" y1="46" x2="60" y2="88" gradientUnits="userSpaceOnUse">
              <stop stop-color="#fde68a"/>
              <stop offset="1" stop-color="#fde68a" stop-opacity="0"/>
            </linearGradient>
          </defs>
        </svg>`,
      earbuds: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="44" width="64" height="50" rx="22" fill="rgba(255,255,255,0.18)" stroke="white" stroke-width="3.5"/>
          <path d="M28 64H92" stroke="white" stroke-width="2.5"/>
          <circle cx="60" cy="74" r="3" fill="#34d399"/>
          <circle cx="44" cy="36" r="10" fill="white"/>
          <rect x="41" y="42" width="6" height="14" rx="3" fill="white"/>
          <circle cx="76" cy="36" r="10" fill="white"/>
          <rect x="73" y="42" width="6" height="14" rx="3" fill="white"/>
        </svg>`,
      hub: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="44" width="88" height="32" rx="8" fill="rgba(255,255,255,0.2)" stroke="white" stroke-width="3.5"/>
          <rect x="26" y="55" width="12" height="10" rx="2" fill="white"/>
          <rect x="44" y="57" width="10" height="6" rx="3" fill="#38bdf8"/>
          <rect x="60" y="57" width="10" height="6" rx="3" fill="#38bdf8"/>
          <rect x="76" y="55" width="16" height="10" rx="2" fill="white"/>
          <circle cx="98" cy="52" r="2.5" fill="#34d399"/>
        </svg>`,
      apparel: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M42 24L20 38L28 54L38 48V94H82V48L92 54L100 38L78 24C74 30 67 33 60 33C53 33 46 30 42 24Z" fill="rgba(255,255,255,0.2)" stroke="white" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M60 33V94" stroke="rgba(255,255,255,0.5)" stroke-width="2.5"/>
          <rect x="66" y="48" width="10" height="12" rx="2" fill="white"/>
        </svg>`,
      gan: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="34" y="24" width="52" height="72" rx="12" fill="rgba(255,255,255,0.18)" stroke="white" stroke-width="3.5"/>
          <rect x="44" y="34" width="32" height="16" rx="4" fill="#09090b" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
          <text x="60" y="45" fill="#34d399" font-size="9" font-family="monospace" font-weight="bold" text-anchor="middle">240W</text>
          <rect x="46" y="58" width="11" height="5" rx="2.5" fill="white"/>
          <rect x="63" y="58" width="11" height="5" rx="2.5" fill="white"/>
          <rect x="46" y="69" width="11" height="5" rx="2.5" fill="white"/>
          <rect x="63" y="68" width="11" height="7" rx="2" fill="#818cf8"/>
        </svg>`,
      deskmat: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 42L98 34L104 82L16 90L22 42Z" fill="rgba(255,255,255,0.2)" stroke="white" stroke-width="3.5" stroke-linejoin="round"/>
          <ellipse cx="78" cy="62" rx="8" ry="12" transform="rotate(-8 78 62)" fill="white"/>
          <rect x="30" y="54" width="32" height="16" rx="4" transform="rotate(-6 30 54)" fill="rgba(255,255,255,0.75)"/>
        </svg>`,
      synth: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="30" width="84" height="60" rx="12" fill="rgba(255,255,255,0.16)" stroke="white" stroke-width="3.5"/>
          <path d="M28 60C35 42 42 78 49 60C56 42 63 78 70 60C77 42 84 78 92 60" stroke="#f472b6" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="34" cy="41" r="3" fill="white"/>
          <circle cx="46" cy="41" r="3" fill="white"/>
          <circle cx="58" cy="41" r="3" fill="white"/>
        </svg>`,
      sling: `
        <svg class="product-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M26 48C26 30 94 30 94 48" stroke="rgba(255,255,255,0.65)" stroke-width="5" stroke-linecap="round"/>
          <rect x="22" y="46" width="76" height="44" rx="18" fill="rgba(255,255,255,0.22)" stroke="white" stroke-width="3.5"/>
          <path d="M26 64H94" stroke="white" stroke-width="3"/>
          <rect x="52" y="58" width="16" height="12" rx="4" fill="#34d399"/>
        </svg>`
    };

    const CATEGORY_ART_MAP = {
      'Audio': 'headphones',
      'Tech Gear': 'charger',
      'Desk Setup': 'keyboard',
      'Digital Bundles': 'digital',
      'Apparel': 'sling'
    };

    /**
     * 2. DEFAULT CURATED CATALOG (12 Products in ₹)
     */
    const DEFAULT_PRODUCTS = [
      {
        id: 'sku-01',
        title: 'Aether Pulse ANC Studio Headphones',
        category: 'Audio',
        price: 18999,
        originalPrice: 24999,
        rating: 4.9,
        reviewsCount: 342,
        badge: 'Bestseller',
        artKey: 'headphones',
        bgGradient: 'linear-gradient(135deg, #4f46e5, #7e22ce, #0f172a)',
        description: 'Reference-grade planar magnetic wireless headphones featuring adaptive hybrid ANC, spatial head-tracking, and 48-hour battery endurance.',
        specs: ['40mm Planar Drivers', '-45dB Hybrid ANC', 'Bluetooth 5.4 + Lossless USB-C', '48h Battery Life']
      },
      {
        id: 'sku-02',
        title: 'Monolith CNC 75% Mechanical Keyboard',
        category: 'Desk Setup',
        price: 14499,
        originalPrice: 17999,
        rating: 4.8,
        reviewsCount: 218,
        badge: 'New Drop',
        artKey: 'keyboard',
        bgGradient: 'linear-gradient(135deg, #334155, #1e293b, #09090b)',
        description: 'Gasket-mounted 75% wireless mechanical keyboard milled from solid 6063 aerospace aluminum with custom pre-lubed linear switches.',
        specs: ['6063 CNC Aluminum Chassis', 'Hot-Swappable PCB', 'Tri-Mode 2.4GHz / BT / Wired', 'South-Facing RGB']
      },
      {
        id: 'sku-03',
        title: 'Chronos MagSafe 3-in-1 Charging Dock',
        category: 'Tech Gear',
        price: 6999,
        originalPrice: 8999,
        rating: 4.7,
        reviewsCount: 164,
        badge: 'Bestseller',
        artKey: 'charger',
        bgGradient: 'linear-gradient(135deg, #059669, #0f766e, #18181b)',
        description: 'Weighted solid-steel Qi2 magnetic charging station engineered to simultaneously fast-charge your phone, watch, and wireless earbuds.',
        specs: ['15W Qi2 Fast Magnetic Charge', 'CNC Weighted Base (540g)', 'Braided 2m USB-C Cable', 'Thermal Shield Protection']
      },
      {
        id: 'sku-04',
        title: 'Lumina Pro Color-Grading LUTs & UI Kit',
        category: 'Digital Bundles',
        price: 3499,
        originalPrice: 5999,
        rating: 4.9,
        reviewsCount: 512,
        badge: 'Limited',
        artKey: 'digital',
        bgGradient: 'linear-gradient(135deg, #c026d3, #4f46e5, #09090b)',
        description: 'Complete digital creator suite containing 65 cinema-grade 16-bit LUTs, 400+ glassmorphic UI components, and 4K film grain overlays.',
        specs: ['65 .CUBE Cinema LUTs', '420+ Auto-Layout Components', 'Commercial License Included', 'Instant Cloud Download']
      },
      {
        id: 'sku-05',
        title: 'Halo Asymmetric Monitor Light Bar',
        category: 'Desk Setup',
        price: 5499,
        originalPrice: null,
        rating: 4.6,
        reviewsCount: 129,
        badge: '',
        artKey: 'lightbar',
        bgGradient: 'linear-gradient(135deg, #d97706, #b45309, #18181b)',
        description: 'Zero-glare optical desk lamp with wireless rotary puck controller, CRI >97 color accuracy, and auto-dimming ambient room sensors.',
        specs: ['CRI Ra > 97 True Color', 'Wireless Aluminum Dial', '2700K–6500K Stepless CCT', 'Fits Curved & Flat Monitors']
      },
      {
        id: 'sku-06',
        title: 'SonicPods Pro Titanium Earbuds',
        category: 'Audio',
        price: 11999,
        originalPrice: 14999,
        rating: 4.8,
        reviewsCount: 289,
        badge: 'New Drop',
        artKey: 'earbuds',
        bgGradient: 'linear-gradient(135deg, #0891b2, #1d4ed8, #0f172a)',
        description: 'Featherweight titanium-housed true wireless earbuds with dual coaxial drivers, aptX Lossless codec support, and IP55 sweat resistance.',
        specs: ['Dual Coaxial Dynamic Drivers', 'aptX Lossless & LDAC', '36h Total Case Playback', 'IP55 Water & Dust Shield']
      },
      {
        id: 'sku-07',
        title: 'Nexus Thunderbolt 4 14-Port Hub',
        category: 'Tech Gear',
        price: 21999,
        originalPrice: 25999,
        rating: 4.9,
        reviewsCount: 94,
        badge: 'Limited',
        artKey: 'hub',
        bgGradient: 'linear-gradient(135deg, #475569, #27272a, #000000)',
        description: 'Single-cable desktop expansion powerhouse delivering 98W host charging, dual 6K 60Hz display output, 2.5GbE Ethernet, and UHS-II SD slots.',
        specs: ['40Gbps Thunderbolt 4', '98W Upstream Power Delivery', 'Dual 6K / Single 8K Display', '2.5Gb Ethernet + SD 4.0']
      },
      {
        id: 'sku-08',
        title: 'Stealth Merino Tech Overshirt',
        category: 'Apparel',
        price: 4999,
        originalPrice: 6499,
        rating: 4.7,
        reviewsCount: 83,
        badge: '',
        artKey: 'apparel',
        bgGradient: 'linear-gradient(135deg, #404040, #292524, #09090b)',
        description: 'Temperature-regulating Japanese merino blend overshirt treated with PFC-free water repellency and hidden magnetic chest utility pockets.',
        specs: ['Japanese Merino-Nylon Weave', 'DWR Water-Repellent Finish', 'Hidden RFID Passport Pocket', '4-Way Articulated Stretch']
      },
      {
        id: 'sku-09',
        title: 'Vortex 240W GaN Prime Desktop Charger',
        category: 'Tech Gear',
        price: 7499,
        originalPrice: 9499,
        rating: 4.8,
        reviewsCount: 410,
        badge: 'Bestseller',
        artKey: 'gan',
        bgGradient: 'linear-gradient(135deg, #2563eb, #4338ca, #09090b)',
        description: 'Ultra-compact Gallium Nitride 4-port power brick with real-time OLED wattage telemetry display for laptops, tablets, and phones.',
        specs: ['240W Max Combined Output', 'Live OLED Wattage Display', '3x USB-C PD 3.1 + 1x USB-A', 'GaN III Cool-Core Tech']
      },
      {
        id: 'sku-10',
        title: 'Studio Acoustic Felt Desk Mat (XL)',
        category: 'Desk Setup',
        price: 2499,
        originalPrice: 3299,
        rating: 4.5,
        reviewsCount: 195,
        badge: '',
        artKey: 'deskmat',
        bgGradient: 'linear-gradient(135deg, #57534e, #3f3f46, #171717)',
        description: '900x400mm high-density virgin wool felt desk mat with anti-slip micro-silicone backing and stitched vegan leather edge trim.',
        specs: ['900mm × 400mm × 4mm', '3mm Virgin Merino Wool Felt', 'Anti-Slip Micro-Dot Base', 'Water-Resistant Coating']
      },
      {
        id: 'sku-11',
        title: 'SynthWave Spatial Sample & Preset Vault',
        category: 'Digital Bundles',
        price: 2999,
        originalPrice: null,
        rating: 4.8,
        reviewsCount: 142,
        badge: 'New Drop',
        artKey: 'synth',
        bgGradient: 'linear-gradient(135deg, #9333ea, #db2777, #09090b)',
        description: 'Over 1,200 royalty-free 24-bit analog synth stems, Serum/Vital wavetable presets, and foley percussion loops crafted for producers.',
        specs: ['1,200+ 24-Bit WAV Samples', '180 Serum & Vital Presets', '100% Royalty-Free Clearance', '3.8 GB Instant Zip']
      },
      {
        id: 'sku-12',
        title: 'AeroShell Waterproof Commuter Sling',
        category: 'Apparel',
        price: 5999,
        originalPrice: 7499,
        rating: 4.9,
        reviewsCount: 276,
        badge: 'Bestseller',
        artKey: 'sling',
        bgGradient: 'linear-gradient(135deg, #0d9488, #065f46, #09090b)',
        description: '6L X-Pac VX21 weatherproof sling bag engineered with Fidlock magnetic V-buckle, padded tablet sleeve, and YKK AquaGuard zippers.',
        specs: ['X-Pac VX21 Sailcloth Shell', 'Fidlock Magnetic Buckle', 'Fits up to 11" Tablet', 'YKK AquaGuard Zippers']
      }
    ];

    /**
     * 3. STATE & STORAGE PERSISTENCE
     */
    const STORAGE_KEYS = {
      PRODUCTS: 'aether_vanilla_products_v1',
      CART: 'aether_vanilla_cart_v1',
      WISHLIST: 'aether_vanilla_wishlist_v1',
      THEME: 'aether_vanilla_theme_v1'
    };

    const state = {
      products: [],
      cart: [],
      wishlist: [],
      viewMode: 'grid', // 'grid' | 'list'
      filters: {
        search: '',
        category: 'All',
        maxPrice: 50000,
        minRating: 0,
        onSaleOnly: false,
        wishlistOnly: false,
        sort: 'featured'
      },
      promoCode: null
    };

    const formatINR = (amount) => new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);

    const escapeHTML = (str) => {
      const div = document.createElement('div');
      div.textContent = String(str);
      return div.innerHTML;
    };

    function getProductArtwork(product) {
      const key = product.artKey || CATEGORY_ART_MAP[product.category] || 'charger';
      return SVG_ARTWORKS[key] || SVG_ARTWORKS.charger;
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');
      const bgBadge = type === 'success' ? 'var(--emerald)' : 'var(--accent)';
      const textBadge = type === 'success' ? '#052e16' : '#ffffff';

      toast.className = 'toast-item glass-modal';
      toast.innerHTML = `
        <span style="width:22px; height:22px; border-radius:50%; background:${bgBadge}; color:${textBadge}; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-weight:800; font-size:0.72rem;">
          ${type === 'success' ? '✓' : 'i'}
        </span>
        <span>${escapeHTML(message)}</span>
      `;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
      }, 3000);
    }

    function loadPersistedState() {
      try {
        const savedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
        state.products = savedProducts ? JSON.parse(savedProducts) : [...DEFAULT_PRODUCTS];

        const savedCart = localStorage.getItem(STORAGE_KEYS.CART);
        state.cart = savedCart ? JSON.parse(savedCart) : [];

        const savedWishlist = localStorage.getItem(STORAGE_KEYS.WISHLIST);
        state.wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];

        const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (e) {
        state.products = [...DEFAULT_PRODUCTS];
        document.documentElement.classList.remove('dark');
      }
    }

    function saveProducts() {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products));
    }

    function saveCart() {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
      updateHeaderBadges();
    }

    function saveWishlist() {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
      updateHeaderBadges();
      updateWishlistNavButton();
    }

    function toggleWishlist(productId, event) {
      if (event) event.stopPropagation();
      const idx = state.wishlist.indexOf(productId);
      const product = state.products.find(p => p.id === productId);
      if (idx === -1) {
        state.wishlist.push(productId);
        if (product) showToast(`Saved "${product.title}" to wishlist`, 'success');
      } else {
        state.wishlist.splice(idx, 1);
        if (product) showToast(`Removed "${product.title}" from wishlist`);
      }
      saveWishlist();
      renderProducts();
    }

    function updateWishlistNavButton() {
      const btn = document.getElementById('wishlistFilterBtn');
      const icon = document.getElementById('navHeartIcon');
      if (state.filters.wishlistOnly) {
        btn.classList.add('active-wishlist');
        icon.setAttribute('fill', '#e11d48');
        icon.setAttribute('stroke', '#e11d48');
      } else {
        btn.classList.remove('active-wishlist');
        icon.setAttribute('fill', 'none');
        icon.setAttribute('stroke', 'currentColor');
      }
    }

    /**
     * 4. CATEGORY PILLS & ACTIVE FILTER CHIPS
     */
    function renderCategoryPills() {
      const container = document.getElementById('categoryPillsContainer');
      const categories = ['All', 'Audio', 'Tech Gear', 'Desk Setup', 'Digital Bundles', 'Apparel'];
      container.innerHTML = categories.map(cat => {
        const count = cat === 'All'
          ? state.products.length
          : state.products.filter(p => p.category === cat).length;
        const activeClass = state.filters.category === cat ? 'active' : '';
        return `
          <button class="cat-pill ${activeClass}" data-cat="${escapeHTML(cat)}">
            <span>${escapeHTML(cat)}</span>
            <span class="cat-count">${count}</span>
          </button>
        `;
      }).join('');

      container.querySelectorAll('.cat-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.filters.category = btn.dataset.cat;
          renderCategoryPills();
          renderProducts();
        });
      });
    }

    function getFilteredProducts() {
      const q = state.filters.search.trim().toLowerCase();
      let list = state.products.filter(p => {
        if (state.filters.category !== 'All' && p.category !== state.filters.category) return false;
        if (p.price > state.filters.maxPrice) return false;
        if (p.rating < state.filters.minRating) return false;
        if (state.filters.onSaleOnly && !(p.originalPrice && p.originalPrice > p.price)) return false;
        if (state.filters.wishlistOnly && !state.wishlist.includes(p.id)) return false;
        if (q) {
          const hay = `${p.title} ${p.category} ${p.description} ${(p.specs || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      switch (state.filters.sort) {
        case 'price-asc':
          list.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          list.sort((a, b) => b.price - a.price);
          break;
        case 'rating-desc':
          list.sort((a, b) => b.rating - a.rating);
          break;
        default:
          break;
      }
      return list;
    }

    function renderActiveFilterChips() {
      const container = document.getElementById('activeFilterChips');
      const chips = [];

      if (state.filters.category !== 'All') {
        chips.push({ key: 'category', label: `Category: ${state.filters.category}` });
      }
      if (state.filters.search.trim()) {
        chips.push({ key: 'search', label: `"${state.filters.search.trim()}"` });
      }
      const sliderMax = Number(document.getElementById('priceRangeInput').max);
      if (state.filters.maxPrice < sliderMax) {
        chips.push({ key: 'maxPrice', label: `Under ${formatINR(state.filters.maxPrice)}` });
      }
      if (state.filters.minRating > 0) {
        chips.push({ key: 'minRating', label: `${state.filters.minRating}★ & up` });
      }
      if (state.filters.onSaleOnly) {
        chips.push({ key: 'onSaleOnly', label: 'On Sale' });
      }
      if (state.filters.wishlistOnly) {
        chips.push({ key: 'wishlistOnly', label: 'Saved Wishlist' });
      }

      if (chips.length === 0) {
        container.innerHTML = `<span style="font-size:0.78rem; color:var(--text-secondary);">Showing all curated instruments</span>`;
        return;
      }

      container.innerHTML = chips.map(c => `
        <button class="filter-chip" data-clear-filter="${c.key}" title="Remove filter">
          <span>${escapeHTML(c.label)}</span>
          <span style="font-weight:800;">×</span>
        </button>
      `).join('');

      container.querySelectorAll('[data-clear-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.clearFilter;
          if (k === 'category') {
            state.filters.category = 'All';
            renderCategoryPills();
          } else if (k === 'search') {
            state.filters.search = '';
            document.getElementById('searchInput').value = '';
            toggleSearchClearBtn();
          } else if (k === 'maxPrice') {
            const slider = document.getElementById('priceRangeInput');
            state.filters.maxPrice = Number(slider.max);
            slider.value = slider.max;
            document.getElementById('priceSliderValue').textContent = formatINR(state.filters.maxPrice);
          } else if (k === 'minRating') {
            state.filters.minRating = 0;
            document.getElementById('ratingSelect').value = '0';
          } else if (k === 'onSaleOnly') {
            state.filters.onSaleOnly = false;
            document.getElementById('onSaleToggle').checked = false;
          } else if (k === 'wishlistOnly') {
            state.filters.wishlistOnly = false;
            updateWishlistNavButton();
          }
          renderProducts();
        });
      });
    }

    function resetAllFilters() {
      const slider = document.getElementById('priceRangeInput');
      state.filters = {
        search: '',
        category: 'All',
        maxPrice: Number(slider.max),
        minRating: 0,
        onSaleOnly: false,
        wishlistOnly: false,
        sort: 'featured'
      };
      document.getElementById('searchInput').value = '';
      toggleSearchClearBtn();
      slider.value = slider.max;
      document.getElementById('priceSliderValue').textContent = formatINR(state.filters.maxPrice);
      document.getElementById('ratingSelect').value = '0';
      document.getElementById('onSaleToggle').checked = false;
      document.getElementById('sortSelect').value = 'featured';
      updateWishlistNavButton();
      renderCategoryPills();
      renderProducts();
    }

    /**
     * 5. PRODUCT GRID & LIST VIEW RENDERER
     */
    function renderProducts() {
      const grid = document.getElementById('productGrid');
      const emptyState = document.getElementById('emptyStateContainer');
      const filtered = getFilteredProducts();

      document.getElementById('statTotalSkus').textContent = state.products.length;
      document.getElementById('resultsCountText').textContent = `Showing ${filtered.length} of ${state.products.length}`;
      renderActiveFilterChips();

      grid.classList.toggle('list-view', state.viewMode === 'list');

      if (filtered.length === 0) {
        grid.innerHTML = '';
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
      }

      emptyState.classList.add('hidden');
      grid.classList.remove('hidden');

      grid.innerHTML = filtered.map((product, index) => {
        const isSaved = state.wishlist.includes(product.id);
        const hasDiscount = product.originalPrice && product.originalPrice > product.price;
        const discountPct = hasDiscount
          ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
          : 0;

        return `
          <article class="bento-card product-card" data-product-id="${escapeHTML(product.id)}" style="animation-delay: ${Math.min(index * 35, 280)}ms;">
            <div class="card-top-group">
              <div class="card-visual" style="background:${escapeHTML(product.bgGradient)};">
                <div class="card-badges">
                  ${product.badge ? `<span class="badge-pill">${escapeHTML(product.badge)}</span>` : ''}
                  ${hasDiscount ? `<span class="badge-pill badge-discount">-${discountPct}%</span>` : ''}
                </div>

                <button class="wishlist-heart-btn" data-wishlist-id="${escapeHTML(product.id)}" title="${isSaved ? 'Remove from Wishlist' : 'Save to Wishlist'}">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? '#f43f5e' : 'none'}" stroke="${isSaved ? '#f43f5e' : 'currentColor'}" stroke-width="2.2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>

                ${getProductArtwork(product)}

                <span class="quick-view-hint">Quick View Specs</span>
              </div>

              <div class="card-body">
                <div class="card-meta">
                  <span class="card-cat-label">${escapeHTML(product.category)}</span>
                  <span class="card-rating">★ ${product.rating.toFixed(1)} <span>(${product.reviewsCount})</span></span>
                </div>
                <h3 class="card-title">${escapeHTML(product.title)}</h3>
                <p class="card-desc">${escapeHTML(product.description)}</p>
              </div>
            </div>

            <div class="card-footer">
              <div>
                <div style="display:flex; align-items:baseline; gap:7px;">
                  <span class="price-current">${formatINR(product.price)}</span>
                  ${hasDiscount ? `<span class="price-mrp">${formatINR(product.originalPrice)}</span>` : ''}
                </div>
                <div class="price-tax-note">Incl. GST • Free Express Ship</div>
              </div>

              <button class="btn-add-bag" data-add-id="${escapeHTML(product.id)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
                <span>Add</span>
              </button>
            </div>
          </article>
        `;
      }).join('');

      // Card Quick-View click
      grid.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => openQuickViewModal(card.dataset.productId));
      });

      // Wishlist Heart click
      grid.querySelectorAll('[data-wishlist-id]').forEach(btn => {
        btn.addEventListener('click', (e) => toggleWishlist(btn.dataset.wishlistId, e));
      });

      // Add to Bag click
      grid.querySelectorAll('[data-add-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          addToCart(btn.dataset.addId, 1);
          btn.classList.add('added-state');
          const origHTML = btn.innerHTML;
          btn.innerHTML = `<span>✓ Added</span>`;
          setTimeout(() => {
            btn.classList.remove('added-state');
            btn.innerHTML = origHTML;
          }, 850);
        });
      });
    }

    /**
     * 6. QUICK-VIEW MODAL
     */
    function openQuickViewModal(productId) {
      const product = state.products.find(p => p.id === productId);
      if (!product) return;

      let modalQty = 1;
      const modal = document.getElementById('quickViewModal');
      const content = document.getElementById('quickViewContent');
      const hasDiscount = product.originalPrice && product.originalPrice > product.price;

      content.innerHTML = `
        <div class="qv-visual" style="background:${escapeHTML(product.bgGradient)};">
          ${product.badge ? `<span class="badge-pill" style="position:absolute; top:16px; left:16px;">${escapeHTML(product.badge)}</span>` : ''}
          ${getProductArtwork(product)}
        </div>

        <div class="qv-details">
          <div>
            <div style="display:flex; align-items:center; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary);">
              <span style="text-transform:uppercase; letter-spacing:0.1em; font-weight:700;">${escapeHTML(product.category)}</span>
              <span style="color:var(--amber); font-weight:700;">★ ${product.rating.toFixed(1)} (${product.reviewsCount} reviews)</span>
            </div>

            <h2 style="font-family:var(--font-display); font-weight:700; font-size:1.58rem; letter-spacing:-0.03em; line-height:1.18; margin-top:8px;">
              ${escapeHTML(product.title)}
            </h2>

            <div style="display:flex; align-items:baseline; gap:10px; margin-top:10px;">
              <span style="font-family:var(--font-display); font-weight:700; font-size:1.7rem; letter-spacing:-0.03em;">${formatINR(product.price)}</span>
              ${hasDiscount ? `<span class="price-mrp" style="font-size:0.9rem;">${formatINR(product.originalPrice)}</span>` : ''}
            </div>

            <p style="font-size:0.86rem; color:var(--text-secondary); margin-top:12px; line-height:1.55;">
              ${escapeHTML(product.description)}
            </p>

            <div style="margin-top:16px;">
              <div style="font-size:0.72rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--text-secondary);">Technical Highlights</div>
              <ul class="specs-grid">
                ${product.specs.map(s => `
                  <li class="spec-item">
                    <span class="spec-dot"></span>
                    <span>${escapeHTML(s)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:12px; padding-top:16px; border-top:1px solid var(--border-hairline);">
            <div class="qty-stepper">
              <button id="qvMinusBtn" class="qty-btn">−</button>
              <span id="qvQtyText" class="qty-val">1</span>
              <button id="qvPlusBtn" class="qty-btn">+</button>
            </div>
            <button id="qvAddToCartBtn" class="btn-primary" style="flex:1; padding:12px 16px; font-size:0.86rem;">
              Add to Bag — ${formatINR(product.price)}
            </button>
          </div>
        </div>
      `;

      modal.classList.remove('hidden');

      const qtyText = document.getElementById('qvQtyText');
      const addBtn = document.getElementById('qvAddToCartBtn');

      document.getElementById('qvMinusBtn').addEventListener('click', () => {
        if (modalQty > 1) {
          modalQty--;
          qtyText.textContent = modalQty;
          addBtn.textContent = `Add to Bag — ${formatINR(product.price * modalQty)}`;
        }
      });

      document.getElementById('qvPlusBtn').addEventListener('click', () => {
        if (modalQty < 15) {
          modalQty++;
          qtyText.textContent = modalQty;
          addBtn.textContent = `Add to Bag — ${formatINR(product.price * modalQty)}`;
        }
      });

      addBtn.addEventListener('click', () => {
        addToCart(product.id, modalQty);
        closeQuickViewModal();
        openCartDrawer();
      });
    }

    function closeQuickViewModal() {
      document.getElementById('quickViewModal').classList.add('hidden');
    }

    /**
     * 7. SHOPPING BAG DRAWER & PROMO / 18% GST ENGINE
     */
    function addToCart(productId, quantity = 1) {
      const product = state.products.find(p => p.id === productId);
      if (!product) return;

      const existing = state.cart.find(item => item.productId === productId);
      if (existing) {
        existing.qty += quantity;
      } else {
        state.cart.push({ productId, qty: quantity });
      }

      saveCart();
      renderCartDrawer();
      showToast(`Added ${quantity}× "${product.title}" to your bag`, 'success');
    }

    function updateCartItemQty(productId, delta) {
      const idx = state.cart.findIndex(item => item.productId === productId);
      if (idx === -1) return;

      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);

      saveCart();
      renderCartDrawer();
    }

    function removeCartItem(productId) {
      state.cart = state.cart.filter(item => item.productId !== productId);
      saveCart();
      renderCartDrawer();
    }

    function updateHeaderBadges() {
      const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById('cartCountBadge').textContent = totalItems;
      document.getElementById('drawerCartCount').textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
      document.getElementById('wishlistCountBadge').textContent = state.wishlist.length;
    }

    function renderCartDrawer() {
      const container = document.getElementById('cartItemsContainer');
      const footer = document.getElementById('cartFooterSection');

      if (state.cart.length === 0) {
        footer.classList.add('hidden');
        container.innerHTML = `
          <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:32px 16px;">
            <div class="empty-icon-box" style="opacity:0.75;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                <path d="M3 6h18"></path>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
            </div>
            <h3 style="font-family:var(--font-display); font-weight:700; font-size:1.1rem;">Your bag is empty</h3>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px; max-width:230px;">
              Add precision audio, desk hardware, or creator bundles to begin.
            </p>
          </div>
        `;
        return;
      }

      footer.classList.remove('hidden');
      let subtotal = 0;

      container.innerHTML = state.cart.map(item => {
        const product = state.products.find(p => p.id === item.productId);
        if (!product) return '';
        const lineTotal = product.price * item.qty;
        subtotal += lineTotal;

        return `
          <div class="cart-item-card">
            <div class="cart-thumb" style="background:${escapeHTML(product.bgGradient)}">
              ${getProductArtwork(product)}
            </div>

            <div style="flex:1; min-width:0;">
              <h4 style="font-weight:600; font-size:0.84rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${escapeHTML(product.title)}
              </h4>
              <div style="font-size:0.74rem; color:var(--text-secondary); margin-top:2px;">
                ${formatINR(product.price)} each
              </div>

              <div style="display:flex; align-items:center; justify-content:space-between; margin-top:8px;">
                <div class="qty-stepper" style="padding:2px;">
                  <button data-cart-minus="${escapeHTML(product.id)}" class="qty-btn" style="width:24px; height:24px; font-size:0.85rem;">−</button>
                  <span class="qty-val" style="width:24px; font-size:0.78rem;">${item.qty}</span>
                  <button data-cart-plus="${escapeHTML(product.id)}" class="qty-btn" style="width:24px; height:24px; font-size:0.85rem;">+</button>
                </div>
                <span style="font-family:var(--font-display); font-weight:700; font-size:0.88rem;">${formatINR(lineTotal)}</span>
              </div>
            </div>

            <button data-cart-remove="${escapeHTML(product.id)}" title="Remove" style="color:var(--text-secondary); padding:4px;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </div>
        `;
      }).join('');

      const discount = state.promoCode === 'SAVE10' ? Math.round(subtotal * 0.10) : 0;
      const taxable = subtotal - discount;
      const gst = Math.round(taxable * 0.18);
      const total = taxable + gst;

      document.getElementById('cartSubtotalText').textContent = formatINR(subtotal);
      const discountRow = document.getElementById('cartDiscountRow');
      if (discount > 0) {
        discountRow.classList.remove('hidden');
        document.getElementById('cartDiscountText').textContent = `-${formatINR(discount)}`;
      } else {
        discountRow.classList.add('hidden');
      }
      document.getElementById('cartGstText').textContent = formatINR(gst);
      document.getElementById('cartTotalText').textContent = formatINR(total);

      container.querySelectorAll('[data-cart-minus]').forEach(btn => {
        btn.addEventListener('click', () => updateCartItemQty(btn.dataset.cartMinus, -1));
      });
      container.querySelectorAll('[data-cart-plus]').forEach(btn => {
        btn.addEventListener('click', () => updateCartItemQty(btn.dataset.cartPlus, 1));
      });
      container.querySelectorAll('[data-cart-remove]').forEach(btn => {
        btn.addEventListener('click', () => removeCartItem(btn.dataset.cartRemove));
      });
    }

    function openCartDrawer() {
      renderCartDrawer();
      const backdrop = document.getElementById('cartDrawerBackdrop');
      const panel = document.getElementById('cartDrawerPanel');
      backdrop.classList.remove('hidden');
      requestAnimationFrame(() => panel.classList.add('open'));
    }

    function closeCartDrawer() {
      const backdrop = document.getElementById('cartDrawerBackdrop');
      const panel = document.getElementById('cartDrawerPanel');
      panel.classList.remove('open');
      setTimeout(() => backdrop.classList.add('hidden'), 280);
    }

    /**
     * 8. LIVE "+ LIST NEW PRODUCT" MODAL
     */
    function openAddProductModal() {
      document.getElementById('addProductModal').classList.remove('hidden');
      document.getElementById('newTitle').focus();
    }

    function closeAddProductModal() {
      document.getElementById('addProductModal').classList.add('hidden');
      document.getElementById('addProductForm').reset();
    }

    function handleCreateProduct(e) {
      e.preventDefault();
      const title = document.getElementById('newTitle').value.trim();
      const category = document.getElementById('newCategory').value;
      const badge = document.getElementById('newBadge').value;
      const price = Number(document.getElementById('newPrice').value);
      const originalPriceRaw = Number(document.getElementById('newOriginalPrice').value);
      const specsRaw = document.getElementById('newSpecs').value.trim();
      const description = document.getElementById('newDescription').value.trim();

      if (!title || !price || !description) return;

      const gradientsByCat = {
        'Audio': 'linear-gradient(135deg, #4f46e5, #6d28d9, #09090b)',
        'Tech Gear': 'linear-gradient(135deg, #059669, #0f766e, #09090b)',
        'Desk Setup': 'linear-gradient(135deg, #d97706, #9a3412, #09090b)',
        'Digital Bundles': 'linear-gradient(135deg, #c026d3, #4338ca, #09090b)',
        'Apparel': 'linear-gradient(135deg, #0284c7, #1e293b, #000000)'
      };

      const specs = specsRaw
        ? specsRaw.split(',').map(s => s.trim()).filter(Boolean)
        : ['Precision Engineered', '1-Year Aether Warranty', 'Express Dispatch'];

      const newProduct = {
        id: 'sku-' + Date.now(),
        title,
        category,
        price,
        originalPrice: originalPriceRaw > price ? originalPriceRaw : null,
        rating: 5.0,
        reviewsCount: 1,
        badge: badge || 'New Drop',
        artKey: CATEGORY_ART_MAP[category] || 'charger',
        bgGradient: gradientsByCat[category] || 'linear-gradient(135deg, #4f46e5, #0f172a)',
        description,
        specs
      };

      state.products.unshift(newProduct);

      // Expand budget slider boundary automatically if new item price exceeds current slider max
      const slider = document.getElementById('priceRangeInput');
      if (price > Number(slider.max)) {
        const newMax = Math.ceil(price / 5000) * 5000;
        slider.max = newMax;
        document.getElementById('priceMaxBoundaryLabel').textContent = formatINR(newMax);
      }
      if (price > state.filters.maxPrice) {
        state.filters.maxPrice = Number(slider.max);
        slider.value = state.filters.maxPrice;
        document.getElementById('priceSliderValue').textContent = formatINR(state.filters.maxPrice);
      }

      saveProducts();
      closeAddProductModal();
      renderCategoryPills();
      renderProducts();
      showToast(`Published "${title}" to live catalog!`, 'success');
    }

    /**
     * 9. BOOTSTRAP & EVENT LISTENERS
     */
    function toggleSearchClearBtn() {
      const input = document.getElementById('searchInput');
      const clearBtn = document.getElementById('clearSearchBtn');
      const kbd = document.getElementById('searchShortcutBadge');
      const hasVal = input.value.trim().length > 0;
      clearBtn.classList.toggle('hidden', !hasVal);
      kbd.classList.toggle('hidden', hasVal);
    }

    document.addEventListener('DOMContentLoaded', () => {
      loadPersistedState();

      // Adjust max price slider if persisted products contain items > 50,000
      const highestPrice = state.products.reduce((max, p) => Math.max(max, p.price), 50000);
      if (highestPrice > 50000) {
        const slider = document.getElementById('priceRangeInput');
        const roundedMax = Math.ceil(highestPrice / 5000) * 5000;
        slider.max = roundedMax;
        slider.value = roundedMax;
        state.filters.maxPrice = roundedMax;
        document.getElementById('priceSliderValue').textContent = formatINR(roundedMax);
        document.getElementById('priceMaxBoundaryLabel').textContent = formatINR(roundedMax);
      }

      updateHeaderBadges();
      updateWishlistNavButton();
      renderCategoryPills();
      renderProducts();

      // Theme Toggle (#000000 Dark / #FFFFFF Light)
      document.getElementById('themeToggleBtn').addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem(STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
      });

      // Brand Reset
      document.getElementById('brandResetBtn').addEventListener('click', resetAllFilters);

      // Search Input & '/' Shortcut
      const searchInput = document.getElementById('searchInput');
      searchInput.addEventListener('input', (e) => {
        state.filters.search = e.target.value;
        toggleSearchClearBtn();
        renderProducts();
      });

      document.getElementById('clearSearchBtn').addEventListener('click', () => {
        searchInput.value = '';
        state.filters.search = '';
        toggleSearchClearBtn();
        renderProducts();
        searchInput.focus();
      });

      document.addEventListener('keydown', (e) => {
        const tag = document.activeElement.tagName;
        if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
          searchInput.focus();
        }
        if (e.key === 'Escape') {
          closeQuickViewModal();
          closeAddProductModal();
          closeCartDrawer();
        }
      });

      // Mobile Sidebar Filter Collapse Toggle
      const mobileFilterToggleBtn = document.getElementById('mobileFilterToggleBtn');
      const filterControlsBody = document.getElementById('filterControlsBody');
      mobileFilterToggleBtn.addEventListener('click', () => {
        const isHidden = filterControlsBody.classList.toggle('hidden');
        mobileFilterToggleBtn.textContent = isHidden ? 'Show Filters' : 'Hide Filters';
      });

      // Price Slider
      document.getElementById('priceRangeInput').addEventListener('input', (e) => {
        state.filters.maxPrice = Number(e.target.value);
        document.getElementById('priceSliderValue').textContent = formatINR(state.filters.maxPrice);
        renderProducts();
      });

      // Rating Select
      document.getElementById('ratingSelect').addEventListener('change', (e) => {
        state.filters.minRating = Number(e.target.value);
        renderProducts();
      });

      // On Sale Toggle
      document.getElementById('onSaleToggle').addEventListener('change', (e) => {
        state.filters.onSaleOnly = e.target.checked;
        renderProducts();
      });

      // Sort Dropdown
      document.getElementById('sortSelect').addEventListener('change', (e) => {
        state.filters.sort = e.target.value;
        renderProducts();
      });

      // Grid / List View Switcher
      const gridViewBtn = document.getElementById('gridViewBtn');
      const listViewBtn = document.getElementById('listViewBtn');
      gridViewBtn.addEventListener('click', () => {
        state.viewMode = 'grid';
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
        renderProducts();
      });
      listViewBtn.addEventListener('click', () => {
        state.viewMode = 'list';
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
        renderProducts();
      });

      // Wishlist Filter Toggle
      document.getElementById('wishlistFilterBtn').addEventListener('click', () => {
        state.filters.wishlistOnly = !state.filters.wishlistOnly;
        updateWishlistNavButton();
        renderProducts();
      });

      // Reset All Buttons
      document.getElementById('sidebarResetBtn').addEventListener('click', resetAllFilters);
      document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

      // Quick View Modal Close
      document.getElementById('closeQuickViewBtn').addEventListener('click', closeQuickViewModal);
      document.getElementById('quickViewModal').addEventListener('click', (e) => {
        if (e.target.id === 'quickViewModal') closeQuickViewModal();
      });

      // Add Product Modal
      document.getElementById('openAddProductBtn').addEventListener('click', openAddProductModal);
      document.getElementById('closeAddProductBtn').addEventListener('click', closeAddProductModal);
      document.getElementById('cancelAddProductBtn').addEventListener('click', closeAddProductModal);
      document.getElementById('addProductModal').addEventListener('click', (e) => {
        if (e.target.id === 'addProductModal') closeAddProductModal();
      });
      document.getElementById('addProductForm').addEventListener('submit', handleCreateProduct);

      // Cart Drawer
      document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);
      document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
      document.getElementById('cartDrawerBackdrop').addEventListener('click', (e) => {
        if (e.target.id === 'cartDrawerBackdrop') closeCartDrawer();
      });

      // Promo Code ('SAVE10')
      document.getElementById('applyPromoBtn').addEventListener('click', () => {
        const code = document.getElementById('promoCodeInput').value.trim().toUpperCase();
        const feedback = document.getElementById('promoFeedbackText');
        feedback.classList.remove('hidden');

        if (code === 'SAVE10') {
          state.promoCode = 'SAVE10';
          feedback.textContent = '✓ Promo code SAVE10 applied (10% instant discount)';
          feedback.style.color = 'var(--emerald)';
          renderCartDrawer();
        } else {
          state.promoCode = null;
          feedback.textContent = 'Invalid code. Try SAVE10 for 10% off.';
          feedback.style.color = 'var(--rose)';
          renderCartDrawer();
        }
      });

      // Express Checkout Simulation
      document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (state.cart.length === 0) return;
        const orderRef = 'AETH-' + Math.floor(100000 + Math.random() * 900000);
        state.cart = [];
        state.promoCode = null;
        document.getElementById('promoCodeInput').value = '';
        document.getElementById('promoFeedbackText').classList.add('hidden');
        saveCart();
        renderCartDrawer();
        closeCartDrawer();
        showToast(`Order ${orderRef} confirmed! Express dispatch scheduled.`, 'success');
      });
    });
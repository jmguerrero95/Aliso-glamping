/**
 * Aplicación principal — ALISO Refugio de Bosque
 * Render editorial, i18n completo, conversión de divisa, mapa interactivo,
 * galería con lightbox, bonos de regalo, FAQ y drawer de refugios.
 */
(function () {
  const App = {
    state: {
      lang: window.BRAND_CONFIG.defaultLanguage,
      currency: window.BRAND_CONFIG.defaultCurrency,
      roomFilter: 'all',
      petOnly: false,
      expFilter: 'all',
      galFilter: 'all',
      activeHotspotId: 'casa-madre',
      activeDayId: 'dawn',
      activeMenuTab: 'desayuno',
      selectedRoomId: 'domo-niebla',
      selectedAddons: new Set(),
      roomSlideIndex: {},
      lightboxIndex: 0,
      giftAmountUSD: 295,
      giftAmountLocal: 1500000,
      giftCustom: false,
      checkIn: null,
      checkOut: null,
      guests: 2
    },

    t(key) {
      const dict = window.I18N[this.state.lang] || window.I18N.es;
      return dict[key] !== undefined ? dict[key] : key;
    },

    getCurrency() {
      return window.BRAND_CONFIG.currencies[this.state.currency] || window.BRAND_CONFIG.currencies.COP;
    },

    toLocal(usdAmount) {
      return Math.round(usdAmount * this.getCurrency().rate);
    },

    formatLocalAmount(localAmount) {
      const c = this.getCurrency();
      const rounded = Math.round(localAmount);
      const formatted = new Intl.NumberFormat(c.locale, {
        maximumFractionDigits: c.decimals
      }).format(rounded);
      return c.code === 'EUR' ? `${formatted} €` : `${c.symbol}${formatted} ${c.code}`;
    },

    formatPrice(usdAmount) {
      return this.formatLocalAmount(this.toLocal(usdAmount));
    },

    toast(message) {
      const region = document.getElementById('toastRegion');
      if (!region) return;
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = message;
      region.appendChild(el);
      setTimeout(() => el.remove(), 3400);
    },

    lastOpener: null,

    init() {
      this.hydrateBrandConfig();
      this.bindGlobalEvents();
      this.renderAll();
      this.setupHeaderScroll();
      this.setupRevealObserver();
      window.BookingEngine.init(this);
    },

    hydrateBrandConfig() {
      const cfg = window.BRAND_CONFIG;
      document.getElementById('currencySelect').value = this.state.currency;
      document.getElementById('currencySelectMobile').value = this.state.currency;
      document.getElementById('headerTemp').textContent = `${cfg.weatherSnapshot.tempC}°C`;
      document.getElementById('heroCoords').textContent = cfg.coordinates.label;
      document.getElementById('faqCoordsVal').textContent = cfg.coordinates.label;
      document.getElementById('faqMapsLink').href = cfg.coordinates.mapsUrl;
      document.getElementById('footerEmail').textContent = cfg.contact.email;
      document.getElementById('footerEmail').href = `mailto:${cfg.contact.email}`;
      document.getElementById('footerPhone').textContent = cfg.contact.phoneDisplay;
      document.getElementById('footerPhone').href = `tel:${cfg.contact.phoneHref}`;
      const igEl = document.getElementById('footerIg');
      igEl.textContent = cfg.contact.instagram;
      igEl.href = cfg.contact.instagramUrl;
      document.getElementById('conciergeFab').href = `https://wa.me/${cfg.contact.whatsappNumber}?text=${encodeURIComponent('Hola ALISO, me gustaría recibir orientación sobre una estadía.')}`;
    },

    applyI18n() {
      const lang = this.state.lang;
      document.documentElement.lang = lang;
      document.title = this.t('metaTitle');

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = this.t(el.dataset.i18n);
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        el.setAttribute('placeholder', this.t(el.dataset.i18nPlaceholder));
      });

      const sub = lang === 'es' ? window.BRAND_CONFIG.brandSubtitleEs : window.BRAND_CONFIG.brandSubtitleEn;
      document.getElementById('brandSubHeader').textContent = sub;
      document.getElementById('brandSubFooter').textContent = sub;
      document.getElementById('faqHoursVal').textContent = lang === 'es'
        ? window.BRAND_CONFIG.contact.conciergeHoursEs
        : window.BRAND_CONFIG.contact.conciergeHoursEn;
      document.getElementById('footerAddress').textContent = lang === 'es'
        ? window.BRAND_CONFIG.locationShortEs
        : window.BRAND_CONFIG.locationShortEn;
      document.getElementById('footerCopyright').textContent = `© ${window.BRAND_CONFIG.year} ${lang === 'es' ? window.BRAND_CONFIG.legalName : window.BRAND_CONFIG.legalNameEn}`;

      document.querySelectorAll('[data-lang]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.lang === lang);
      });
    },

    renderAll() {
      this.applyI18n();
      this.renderRooms();
      this.renderMap();
      this.renderDayTimeline();
      this.renderExperiences();
      this.renderMenu();
      this.renderGallery();
      this.renderReviews();
      this.renderFaq();
      this.syncGiftCustomCurrency(false);
      this.updateGiftPreview();
      this.updateStaticPrices();
      if (window.BookingEngine && window.BookingEngine.app) {
        window.BookingEngine.render();
      }
    },

    updateStaticPrices() {
      const minUSD = Math.min(...window.SITE_DATA.accommodations.map((r) => r.priceWeekdayUSD));
      document.getElementById('mobileMinPrice').textContent = this.formatPrice(minUSD);
      document.querySelectorAll('[data-price-usd]').forEach((el) => {
        el.textContent = this.formatPrice(Number(el.dataset.priceUsd));
      });
    },

    /* ---------------- REFUGIOS ---------------- */
    renderRooms() {
      const grid = document.getElementById('roomsGrid');
      if (!grid) return;
      const lang = this.state.lang;
      const list = window.SITE_DATA.accommodations.filter((r) => {
        const matchCat = this.state.roomFilter === 'all' || r.category === this.state.roomFilter;
        const matchPet = !this.state.petOnly || r.petFriendly;
        return matchCat && matchPet;
      });

      if (!list.length) {
        grid.innerHTML = `<div class="empty-state">${this.t('stayNoResults')}</div>`;
        return;
      }

      grid.innerHTML = list.map((room) => {
        const idx = this.state.roomSlideIndex[room.id] || 0;
        const imgUrl = room.images[idx] || room.images[0];
        return `
          <article class="room-card">
            <div class="room-media">
              <img src="${imgUrl}" alt="${room.name[lang]}" loading="lazy" data-room-img="${room.id}" data-fallback="${room.fallbackImage}">
              <span class="room-badge">${room.badge[lang]}</span>
              <span class="room-code">${room.code}</span>
              <div class="room-carousel-controls">
                <button type="button" class="room-nav-btn" data-slide-room="${room.id}" data-dir="-1" aria-label="Imagen anterior">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <div class="room-dots">${room.images.map((_, i) => `<span class="${i === idx ? 'is-active' : ''}"></span>`).join('')}</div>
                <button type="button" class="room-nav-btn" data-slide-room="${room.id}" data-dir="1" aria-label="Siguiente imagen">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              </div>
            </div>
            <div class="room-body">
              <div class="room-head">
                <h3>${room.name[lang]}</h3>
                <div class="room-price">
                  <small>${this.t('stayFrom')}</small>
                  <strong>${this.formatPrice(room.priceWeekdayUSD)}</strong>
                  <small>${this.t('stayPerNight')}</small>
                </div>
              </div>
              <p class="room-tagline">${room.tagline[lang]}</p>
              <div class="room-specs">
                <span>${room.areaM2} m²</span>
                <span>${room.maxGuests} ${this.t('stayMaxGuests')}</span>
                <span>${room.bedType[lang]}</span>
              </div>
              <div class="room-actions">
                <button type="button" class="btn btn--outline btn--sm" data-open-room="${room.id}">${this.t('stayDetails')}</button>
                <button type="button" class="btn btn--primary btn--sm" data-book-room="${room.id}">${this.t('stayBook')}</button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      grid.querySelectorAll('img[data-fallback]').forEach((img) => {
        img.addEventListener('error', function onErr() {
          this.removeEventListener('error', onErr);
          this.src = this.dataset.fallback;
        });
      });

      grid.querySelectorAll('[data-slide-room]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.slideRoom;
          const dir = Number(btn.dataset.dir);
          const room = window.SITE_DATA.accommodations.find((r) => r.id === id);
          const cur = this.state.roomSlideIndex[id] || 0;
          this.state.roomSlideIndex[id] = (cur + dir + room.images.length) % room.images.length;
          this.renderRooms();
        });
      });

      grid.querySelectorAll('[data-open-room]').forEach((btn) => {
        btn.addEventListener('click', () => this.openRoomDetail(btn.dataset.openRoom));
      });
      grid.querySelectorAll('[data-book-room]').forEach((btn) => {
        btn.addEventListener('click', () => window.BookingEngine.open(1, btn.dataset.bookRoom));
      });
    },

    openRoomDetail(roomId) {
      const room = window.SITE_DATA.accommodations.find((r) => r.id === roomId);
      if (!room) return;
      const lang = this.state.lang;
      document.getElementById('roomModalCode').textContent = `${room.code} · ${room.badge[lang]}`;
      document.getElementById('roomModalTitle').textContent = room.name[lang];

      const body = document.getElementById('roomModalBody');
      body.innerHTML = `
        <div class="room-detail-gallery">
          <img class="is-main" id="detailMainImg" src="${room.images[0]}" alt="${room.name[lang]}">
          <div class="room-thumb-row">
            ${room.images.map((src, i) => `
              <button type="button" class="${i === 0 ? 'is-active' : ''}" data-thumb-src="${src}">
                <img src="${src}" alt="${room.name[lang]} ${i + 1}">
              </button>
            `).join('')}
          </div>
        </div>
        <p style="color:var(--ink-secondary);">${room.description[lang]}</p>

        <div class="spec-grid-4">
          <div><small>${this.t('roomSpecsArea')}</small><strong>${room.areaM2} m²</strong></div>
          <div><small>${this.t('roomSpecsGuests')}</small><strong>${room.maxGuests} ${this.t('stayMaxGuests')}</strong></div>
          <div><small>${this.t('roomSpecsBed')}</small><strong>${room.bedType[lang]}</strong></div>
          <div><small>${this.t('roomSpecsPets')}</small><strong>${room.petFriendly ? this.t('roomPetsYes') : this.t('roomPetsNo')}</strong></div>
        </div>

        <p class="eyebrow" style="margin-bottom:0.2rem;">${this.t('roomAmenitiesTitle')}</p>
        <ul class="detail-list">${room.amenities[lang].map((a) => `<li>${a}</li>`).join('')}</ul>

        <p class="eyebrow" style="margin-bottom:0.2rem;">${this.t('roomIncludedTitle')}</p>
        <ul class="detail-list">${room.included[lang].map((a) => `<li>${a}</li>`).join('')}</ul>

        <div class="booking-nav-row">
          <div style="font-family:var(--font-mono);font-size:0.78rem;">
            <div>${this.t('roomWeekdayRate')}: <strong>${this.formatPrice(room.priceWeekdayUSD)}</strong></div>
            <div style="color:var(--ink-muted);">${this.t('roomWeekendRate')}: ${this.formatPrice(room.priceWeekendUSD)}</div>
          </div>
          <button type="button" class="btn btn--clay" id="detailBookBtn">${this.t('roomBookThis')}</button>
        </div>
      `;

      body.querySelectorAll('img').forEach((img) => {
        img.addEventListener('error', function onErr() {
          this.removeEventListener('error', onErr);
          this.src = room.fallbackImage;
        });
      });

      body.querySelectorAll('[data-thumb-src]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.getElementById('detailMainImg').src = btn.dataset.thumbSrc;
          body.querySelectorAll('[data-thumb-src]').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
        });
      });

      document.getElementById('detailBookBtn').addEventListener('click', () => {
        this.closeAllModals();
        window.BookingEngine.open(1, room.id);
      });

      this.openModal('roomModal');
    },

    /* ---------------- MAPA TOPOGRÁFICO ---------------- */
    renderMap() {
      const layer = document.getElementById('mapPinsLayer');
      const chips = document.getElementById('mapChipList');
      const panel = document.getElementById('mapDetailPanel');
      if (!layer || !panel) return;
      const lang = this.state.lang;
      const ns = 'http://www.w3.org/2000/svg';

      layer.innerHTML = '';
      window.SITE_DATA.estateHotspots.forEach((h) => {
        const isActive = h.id === this.state.activeHotspotId;
        const isRefuge = h.actionType === 'room';
        const g = document.createElementNS(ns, 'g');
        g.setAttribute('class', `map-pin ${isRefuge ? 'is-refuge' : ''} ${isActive ? 'is-active' : ''}`);
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', h.label[lang]);

        const ring = document.createElementNS(ns, 'circle');
        ring.setAttribute('class', 'pin-ring');
        ring.setAttribute('cx', h.x);
        ring.setAttribute('cy', h.y);
        ring.setAttribute('r', '17');

        const dot = document.createElementNS(ns, 'circle');
        dot.setAttribute('class', 'pin-dot');
        dot.setAttribute('cx', h.x);
        dot.setAttribute('cy', h.y);
        dot.setAttribute('r', '7');

        const label = h.label[lang];
        const estWidth = Math.max(58, Math.round(label.length * 6.5 + 14));
        const pos = h.labelPos === 'below' ? 27 : -17;
        const rectY = h.labelPos === 'below' ? 15 : -29;

        const rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('x', String(h.x - estWidth / 2));
        rect.setAttribute('y', String(h.y + rectY));
        rect.setAttribute('width', String(estWidth));
        rect.setAttribute('height', '17');
        rect.setAttribute('rx', '2');
        rect.setAttribute('fill', '#EAE2D3');
        rect.setAttribute('fill-opacity', '0.94');
        rect.setAttribute('stroke', isActive ? '#9F5C3B' : '#8C806D');
        rect.setAttribute('stroke-width', isActive ? '0.9' : '0.45');
        rect.setAttribute('stroke-opacity', isActive ? '0.85' : '0.35');

        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', String(h.x));
        text.setAttribute('y', String(h.y + pos));
        text.setAttribute('text-anchor', 'middle');
        text.textContent = label;

        g.appendChild(ring);
        g.appendChild(dot);
        g.appendChild(rect);
        g.appendChild(text);

        const activate = () => {
          this.state.activeHotspotId = h.id;
          this.renderMap();
        };
        g.addEventListener('click', activate);
        g.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
        layer.appendChild(g);
      });

      if (chips) {
        chips.innerHTML = window.SITE_DATA.estateHotspots.map((h) => `
          <button type="button" class="map-chip ${h.id === this.state.activeHotspotId ? 'is-active' : ''}" data-map-chip="${h.id}">${h.label[lang]}</button>
        `).join('');
        chips.querySelectorAll('[data-map-chip]').forEach((btn) => {
          btn.addEventListener('click', () => {
            this.state.activeHotspotId = btn.dataset.mapChip;
            this.renderMap();
          });
        });
      }

      const active = window.SITE_DATA.estateHotspots.find((h) => h.id === this.state.activeHotspotId)
        || window.SITE_DATA.estateHotspots[0];

      panel.innerHTML = `
        <img src="${active.image}" alt="${active.label[lang]}" loading="lazy">
        <div class="map-panel-body">
          <div class="map-panel-kind">${active.kind[lang]}</div>
          <h3>${active.label[lang]}</h3>
          <p>${active.description[lang]}</p>
          <div class="map-panel-stats">
            <div><small>${this.t('mapElevation')}</small><strong>${active.elevation}</strong></div>
            <div><small>${this.t('mapWalk')}</small><strong>${active.walkTime[lang]}</strong></div>
          </div>
          <button type="button" class="btn btn--outline btn--sm btn--block" id="mapActionBtn">${active.actionLabel[lang]}</button>
        </div>
      `;

      document.getElementById('mapActionBtn').addEventListener('click', () => {
        if (active.actionType === 'room') {
          this.openRoomDetail(active.actionTarget);
        } else {
          const target = document.querySelector(active.actionTarget);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    },

    /* ---------------- UN DÍA EN ALISO ---------------- */
    renderDayTimeline() {
      const tabs = document.getElementById('dayTabs');
      const stage = document.getElementById('dayStage');
      if (!tabs || !stage) return;
      const lang = this.state.lang;
      const items = window.SITE_DATA.dayTimeline;

      tabs.innerHTML = items.map((item) => `
        <button type="button" role="tab" class="day-tab ${item.id === this.state.activeDayId ? 'is-active' : ''}" data-day-id="${item.id}" aria-selected="${item.id === this.state.activeDayId}">
          <strong>${item.time}</strong>
          <span>${item.label[lang]}</span>
        </button>
      `).join('');

      tabs.querySelectorAll('[data-day-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.state.activeDayId = btn.dataset.dayId;
          this.renderDayTimeline();
        });
      });

      const active = items.find((i) => i.id === this.state.activeDayId) || items[0];
      stage.innerHTML = `
        <div class="day-stage-media">
          <img src="${active.image}" alt="${active.title[lang]}" loading="lazy">
        </div>
        <div class="day-stage-copy">
          <div class="day-stage-metric">${active.time} · ${active.metric[lang]}</div>
          <h3>${active.title[lang]}</h3>
          <p>${active.copy[lang]}</p>
        </div>
      `;
    },

    /* ---------------- EXPERIENCIAS ---------------- */
    toggleAddon(id) {
      if (this.state.selectedAddons.has(id)) {
        this.state.selectedAddons.delete(id);
      } else {
        this.state.selectedAddons.add(id);
      }
      this.renderExperiences();
    },

    renderExperiences() {
      const grid = document.getElementById('expGrid');
      const bar = document.getElementById('expProceedBar');
      const countEl = document.getElementById('expProceedCount');
      if (!grid) return;
      const lang = this.state.lang;

      const list = window.SITE_DATA.experiences.filter((e) =>
        this.state.expFilter === 'all' || e.category === this.state.expFilter
      );

      grid.innerHTML = list.map((exp) => {
        const selected = this.state.selectedAddons.has(exp.id);
        return `
          <article class="exp-card ${selected ? 'is-selected' : ''}">
            <img src="${exp.image}" alt="${exp.title[lang]}" loading="lazy">
            <div class="exp-body">
              <div class="exp-meta">
                <span>${exp.duration[lang]}</span>
                <span>${exp.schedule[lang]}</span>
              </div>
              <h3>${exp.title[lang]}</h3>
              <p>${exp.summary[lang]}</p>
              <div class="exp-foot">
                <div class="exp-price">
                  <strong>${this.formatPrice(exp.priceUSD)}</strong>
                  <small>${exp.perUnit[lang]}</small>
                </div>
                <button type="button" class="exp-toggle-btn ${selected ? 'is-selected' : ''}" data-exp-toggle="${exp.id}">
                  ${selected ? this.t('expAdded') : `+ ${this.t('expAdd')}`}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      grid.querySelectorAll('[data-exp-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.toggleAddon(btn.dataset.expToggle);
          const added = this.state.selectedAddons.has(btn.dataset.expToggle);
          this.toast(added ? this.t('expAdded') : (lang === 'es' ? 'Experiencia retirada del resumen.' : 'Experience removed from summary.'));
        });
      });

      const count = this.state.selectedAddons.size;
      if (bar && countEl) {
        bar.classList.toggle('is-visible', count > 0);
        countEl.textContent = `${count} ${this.t('expProceedBar')}`;
      }
    },

    /* ---------------- GASTRONOMÍA ---------------- */
    renderMenu() {
      const tabs = document.getElementById('menuTabs');
      const stage = document.getElementById('menuStage');
      if (!tabs || !stage) return;
      const lang = this.state.lang;
      const keys = Object.keys(window.SITE_DATA.menuTabs);

      tabs.innerHTML = keys.map((key) => `
        <button type="button" role="tab" class="filter-tab ${key === this.state.activeMenuTab ? 'is-active' : ''}" data-menu-key="${key}">
          ${window.SITE_DATA.menuTabs[key].label[lang]}
        </button>
      `).join('');

      tabs.querySelectorAll('[data-menu-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.state.activeMenuTab = btn.dataset.menuKey;
          this.renderMenu();
        });
      });

      const active = window.SITE_DATA.menuTabs[this.state.activeMenuTab] || window.SITE_DATA.menuTabs.desayuno;
      stage.innerHTML = `
        <div class="menu-visual">
          <figure>
            <img src="${active.image}" alt="${active.label[lang]}" loading="lazy">
            <figcaption>
              <span>${active.caption[lang]}</span>
              <span>${active.hours}</span>
            </figcaption>
          </figure>
        </div>
        <div>
          <ul class="menu-list">
            ${active.items.map((item) => `
              <li class="menu-item">
                <div class="menu-item-head">
                  <h4>${item.name[lang]}</h4>
                  <span class="menu-tag">${item.tag[lang]}</span>
                </div>
                <p>${item.desc[lang]}</p>
              </li>
            `).join('')}
          </ul>
          <div class="menu-footer-cta">
            <button type="button" class="btn btn--primary" id="bookPrivateDinnerBtn">${this.t('tableBookPrivate')}</button>
            <small>${this.t('tableDietaryNote')}</small>
          </div>
        </div>
      `;

      document.getElementById('bookPrivateDinnerBtn').addEventListener('click', () => {
        this.state.selectedAddons.add('cena-fuego');
        this.renderExperiences();
        window.BookingEngine.open(2);
      });
    },

    /* ---------------- GALERÍA & LIGHTBOX ---------------- */
    getFilteredGallery() {
      return window.SITE_DATA.gallery.filter((g) =>
        this.state.galFilter === 'all' || g.category === this.state.galFilter
      );
    },

    renderGallery() {
      const grid = document.getElementById('galleryGrid');
      if (!grid) return;
      const lang = this.state.lang;
      const list = this.getFilteredGallery();

      grid.innerHTML = list.map((g, i) => `
        <button type="button" class="gallery-item ${g.span === 'wide' ? 'is-wide' : ''}" data-gal-idx="${i}">
          <img src="${g.image}" alt="${g.caption[lang]}" loading="lazy">
          <span class="gallery-caption">${g.caption[lang]}</span>
        </button>
      `).join('');

      grid.querySelectorAll('[data-gal-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.state.lightboxIndex = Number(btn.dataset.galIdx);
          this.openLightbox();
        });
      });
    },

    openLightbox() {
      const list = this.getFilteredGallery();
      if (!list.length) return;
      this.openModal('lightboxModal');
      const item = list[this.state.lightboxIndex % list.length];
      const img = document.getElementById('lightboxImg');
      img.src = item.image;
      img.alt = item.caption[this.state.lang];
      img.hidden = false;
      document.getElementById('lightboxCaption').textContent = item.caption[this.state.lang];
    },

    stepLightbox(dir) {
      const list = this.getFilteredGallery();
      if (!list.length) return;
      this.state.lightboxIndex = (this.state.lightboxIndex + dir + list.length) % list.length;
      const item = list[this.state.lightboxIndex];
      const img = document.getElementById('lightboxImg');
      img.hidden = false;
      img.src = item.image;
      img.alt = item.caption[this.state.lang];
      document.getElementById('lightboxCaption').textContent = item.caption[this.state.lang];
    },

    /* ---------------- BONOS DE REGALO ---------------- */
    syncGiftCustomCurrency(resetValue = true) {
      const cfg = {
        COP: { min: 200000, max: 12000000, step: 50000, value: 1500000 },
        USD: { min: 100, max: 3000, step: 10, value: 400 },
        EUR: { min: 100, max: 2800, step: 10, value: 370 }
      }[this.state.currency] || { min: 100, max: 3000, step: 10, value: 400 };

      const btnCurr = document.getElementById('giftCustomBtnCurrency');
      const label = document.getElementById('giftCustomLabel');
      const input = document.getElementById('giftCustomAmount');
      if (btnCurr) btnCurr.textContent = this.state.currency;
      if (label) label.textContent = this.state.currency;
      if (input) {
        input.min = String(cfg.min);
        input.max = String(cfg.max);
        input.step = String(cfg.step);
        if (resetValue || !input.value) {
          input.value = String(cfg.value);
        }
        this.state.giftAmountLocal = Number(input.value) || cfg.value;
      }
    },

    getGiftAmountFormatted() {
      return this.state.giftCustom
        ? this.formatLocalAmount(this.state.giftAmountLocal)
        : this.formatPrice(this.state.giftAmountUSD);
    },

    updateGiftPreview() {
      const lang = this.state.lang;
      const forVal = document.getElementById('giftFor').value.trim();
      const fromVal = document.getElementById('giftFrom').value.trim();
      const noteVal = document.getElementById('giftNote').value.trim();

      document.getElementById('voucherRecipient').textContent = forVal || (lang === 'es' ? 'Paula y Nicolás' : 'Paula & Nicolás');
      const fromDisplay = fromVal || (lang === 'es' ? 'Tu\u00A0familia' : 'Your\u00A0family');
      document.getElementById('voucherFromText').textContent = `${lang === 'es' ? 'De:' : 'From:'}\u00A0${fromDisplay.replace(/\s+/g, '\u00A0')}`;
      document.getElementById('voucherNoteText').textContent = noteVal || this.t('giftNotePlaceholder');
      document.getElementById('voucherAmount').textContent = this.getGiftAmountFormatted();
    },

    /* ---------------- RESEÑAS & FAQ ---------------- */
    renderReviews() {
      const grid = document.getElementById('reviewsGrid');
      if (!grid) return;
      const lang = this.state.lang;
      grid.innerHTML = window.SITE_DATA.reviews.map((r) => `
        <article class="review-card">
          <p class="review-quote">“${r.quote[lang]}”</p>
          <div class="review-meta">
            <strong>${r.author}</strong>
            <span>${r.origin[lang]} · ${r.date[lang]}</span>
          </div>
        </article>
      `).join('');
    },

    renderFaq() {
      const list = document.getElementById('faqList');
      if (!list) return;
      const lang = this.state.lang;
      list.innerHTML = window.SITE_DATA.faqs.map((item, i) => `
        <div class="faq-item ${i === 0 ? 'is-open' : ''}">
          <button type="button" class="faq-trigger" aria-expanded="${i === 0}">
            <span>${item.q[lang]}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </button>
          <div class="faq-panel" style="${i === 0 ? 'max-height:260px;' : ''}">
            <p>${item.a[lang]}</p>
          </div>
        </div>
      `).join('');

      list.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.parentElement;
          const panel = item.querySelector('.faq-panel');
          const open = item.classList.toggle('is-open');
          btn.setAttribute('aria-expanded', open);
          panel.style.maxHeight = open ? `${panel.scrollHeight + 24}px` : '0px';
        });
      });
    },

    /* ---------------- MODALES ---------------- */
    openModal(id) {
      this.lastOpener = document.activeElement;
      this.closeAllModals(true);
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.add('is-open');
      el.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      const closeBtn = el.querySelector('.modal-close, .lightbox-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    },

    closeAllModals(keepFocus = false) {
      let closedAny = false;
      document.querySelectorAll('.overlay.is-open').forEach((el) => {
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
        closedAny = true;
      });
      const lbImg = document.getElementById('lightboxImg');
      if (lbImg && !keepFocus) {
        lbImg.removeAttribute('src');
        lbImg.hidden = true;
      }
      document.body.classList.remove('modal-open');
      if (!keepFocus && closedAny && this.lastOpener && typeof this.lastOpener.focus === 'function') {
        this.lastOpener.focus({ preventScroll: true });
      }
    },

    openWeatherGuide() {
      const lang = this.state.lang;
      const w = window.BRAND_CONFIG.weatherSnapshot;
      const g = window.SITE_DATA.packingGuide;
      document.getElementById('weatherModalBody').innerHTML = `
        <div class="weather-now-box">
          <div>
            <small style="font-family:var(--font-mono);font-size:0.65rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--accent-ochre);">${this.t('weatherNowLabel')}</small>
            <div class="weather-now-temp">${w.tempC}°C</div>
            <div style="font-size:0.9rem;color:var(--ink-on-dark-muted);">${lang === 'es' ? w.conditionEs : w.conditionEn}</div>
          </div>
          <div style="text-align:right;font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-on-dark-muted);">
            <div>${w.minC}° / ${w.maxC}°C</div>
            <div>${lang === 'es' ? 'Humedad' : 'Humidity'}: ${w.humidity}%</div>
            <div>${lang === 'es' ? 'Atardecer' : 'Sunset'}: ${w.sunsetTime}</div>
          </div>
        </div>

        <p class="eyebrow" style="margin-bottom:0.65rem;">${this.t('weatherSeasonsTitle')}</p>
        ${g.seasons.map((s) => `
          <div class="season-card">
            <strong>${s.label[lang]} <span>${s.temp}</span></strong>
            <p>${s.note[lang]}</p>
          </div>
        `).join('')}

        <p class="eyebrow" style="margin-top:1.3rem;margin-bottom:0.2rem;">${this.t('weatherPackTitle')}</p>
        <ul class="detail-list">${g.essentials[lang].map((e) => `<li>${e}</li>`).join('')}</ul>

        <p class="eyebrow" style="margin-bottom:0.2rem;">${this.t('weatherProvidedTitle')}</p>
        <ul class="detail-list">${g.provided[lang].map((e) => `<li>${e}</li>`).join('')}</ul>
      `;
      this.openModal('weatherModal');
    },

    openLegal(key) {
      const lang = this.state.lang;
      const entry = window.SITE_DATA.legalContent[key];
      if (!entry) return;
      document.getElementById('legalModalTitle').textContent = entry.title[lang];
      document.getElementById('legalModalBody').innerHTML = entry.body[lang]
        .map((p) => `<p style="color:var(--ink-secondary);margin-bottom:1rem;">${p}</p>`)
        .join('');
      this.openModal('legalModal');
    },

    /* ---------------- EVENTOS GLOBALES ---------------- */
    bindGlobalEvents() {
      // Idioma
      document.querySelectorAll('[data-lang]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.state.lang = btn.dataset.lang;
          this.renderAll();
        });
      });

      // Moneda sincronizada desktop & mobile
      ['currencySelect', 'currencySelectMobile'].forEach((id) => {
        const sel = document.getElementById(id);
        if (!sel) return;
        sel.addEventListener('change', (e) => {
          this.state.currency = e.target.value;
          document.getElementById('currencySelect').value = this.state.currency;
          document.getElementById('currencySelectMobile').value = this.state.currency;
          this.syncGiftCustomCurrency(true);
          this.renderAll();
        });
      });

      // Filtros de refugios
      document.querySelectorAll('#roomFilterTabs .filter-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          this.state.roomFilter = tab.dataset.filter;
          document.querySelectorAll('#roomFilterTabs .filter-tab').forEach((t) => t.classList.remove('is-active'));
          tab.classList.add('is-active');
          this.renderRooms();
        });
      });
      document.getElementById('petOnlyToggle').addEventListener('change', (e) => {
        this.state.petOnly = e.target.checked;
        this.renderRooms();
      });

      // Filtros de experiencias
      document.querySelectorAll('#expFilterTabs .filter-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          this.state.expFilter = tab.dataset.expFilter;
          document.querySelectorAll('#expFilterTabs .filter-tab').forEach((t) => t.classList.remove('is-active'));
          tab.classList.add('is-active');
          this.renderExperiences();
        });
      });

      // Filtros de galería
      document.querySelectorAll('#galleryFilterTabs .filter-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          this.state.galFilter = tab.dataset.galFilter;
          document.querySelectorAll('#galleryFilterTabs .filter-tab').forEach((t) => t.classList.remove('is-active'));
          tab.classList.add('is-active');
          this.renderGallery();
        });
      });

      // Bonos de regalo
      document.querySelectorAll('#giftPackages .gift-pkg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#giftPackages .gift-pkg-btn').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          const customWrap = document.getElementById('giftCustomWrap');
          if (btn.dataset.giftUsd === 'custom') {
            this.state.giftCustom = true;
            customWrap.hidden = false;
            this.syncGiftCustomCurrency(false);
          } else {
            this.state.giftCustom = false;
            customWrap.hidden = true;
            this.state.giftAmountUSD = Number(btn.dataset.giftUsd);
          }
          this.updateGiftPreview();
        });
      });
      document.getElementById('giftCustomAmount').addEventListener('input', (e) => {
        const minVal = Number(e.target.min) || 50;
        this.state.giftAmountLocal = Math.max(minVal, Number(e.target.value) || minVal);
        this.updateGiftPreview();
      });
      ['giftFor', 'giftFrom', 'giftNote'].forEach((id) => {
        document.getElementById(id).addEventListener('input', () => this.updateGiftPreview());
      });
      document.getElementById('giftPrintBtn').addEventListener('click', () => {
        document.body.classList.add('printing-voucher');
        window.print();
        setTimeout(() => document.body.classList.remove('printing-voucher'), 400);
      });
      document.getElementById('giftForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const recipient = document.getElementById('voucherRecipient').textContent;
        const msg = `Hola ${window.BRAND_CONFIG.brandName}, deseo solicitar un Bono de Regalo por ${this.getGiftAmountFormatted()} para ${recipient}.`;
        window.open(`https://wa.me/${window.BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });

      // Newsletter
      document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('newsletterEmail');
        const msg = document.getElementById('newsletterMsg');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
          msg.textContent = this.t('footerNewsError');
          return;
        }
        msg.textContent = this.t('footerNewsSuccess');
        input.value = '';
      });

      // Triggers globales para modales
      document.querySelectorAll('[data-open-booking]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.closeMobileDrawer();
          window.BookingEngine.open(Number(btn.dataset.openStep) || 1);
        });
      });
      document.querySelectorAll('[data-open-weather]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.closeMobileDrawer();
          this.openWeatherGuide();
        });
      });
      document.querySelectorAll('[data-open-legal]').forEach((btn) => {
        btn.addEventListener('click', () => this.openLegal(btn.dataset.openLegal));
      });
      document.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => this.closeAllModals());
      });
      document.querySelectorAll('.overlay').forEach((overlay) => {
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) this.closeAllModals();
        });
      });

      // Lightbox nav
      document.getElementById('lightboxPrev').addEventListener('click', () => this.stepLightbox(-1));
      document.getElementById('lightboxNext').addEventListener('click', () => this.stepLightbox(1));

      // Teclado (capture phase para cerrar todos los modales con Escape sin interferencia)
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Esc') {
          const hasOpen = document.querySelector('.overlay.is-open, .mobile-drawer.is-open');
          if (hasOpen) e.preventDefault();
          this.closeAllModals();
          this.closeMobileDrawer();
          return;
        }
        const lbOpen = document.getElementById('lightboxModal').classList.contains('is-open');
        if (lbOpen && e.key === 'ArrowLeft') this.stepLightbox(-1);
        if (lbOpen && e.key === 'ArrowRight') this.stepLightbox(1);
      }, true);

      // Mobile drawer
      document.getElementById('openMobileMenu').addEventListener('click', () => this.openMobileDrawer());
      document.getElementById('closeMobileMenu').addEventListener('click', () => this.closeMobileDrawer());
      document.querySelectorAll('#mobileDrawer a').forEach((a) => {
        a.addEventListener('click', () => this.closeMobileDrawer());
      });
    },

    openMobileDrawer() {
      const drawer = document.getElementById('mobileDrawer');
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      document.getElementById('openMobileMenu').setAttribute('aria-expanded', 'true');
      document.body.classList.add('modal-open');
    },

    closeMobileDrawer() {
      const drawer = document.getElementById('mobileDrawer');
      if (!drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.getElementById('openMobileMenu').setAttribute('aria-expanded', 'false');
      document.body.classList.remove('modal-open');
    },

    setupHeaderScroll() {
      const header = document.getElementById('siteHeader');
      const fab = document.getElementById('conciergeFab');
      const updateFabAvoidance = () => {
        if (!fab) return;
        const show = window.scrollY > 420;
        fab.classList.toggle('is-visible', show);
        if (!show) {
          fab.classList.remove('is-avoiding');
          return;
        }
        const footer = document.querySelector('.site-footer');
        if (footer && footer.getBoundingClientRect().top < window.innerHeight) {
          fab.classList.add('is-avoiding');
          return;
        }
        const fr = fab.getBoundingClientRect();
        const pad = 10;
        const targets = document.querySelectorAll('.exp-toggle-btn, .exp-proceed-bar.is-visible');
        let collides = false;
        for (const el of targets) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const overlap = !(fr.right + pad < r.left || fr.left - pad > r.right || fr.bottom + pad < r.top || fr.top - pad > r.bottom);
          if (overlap) {
            collides = true;
            break;
          }
        }
        fab.classList.toggle('is-avoiding', collides);
      };
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 56);
        updateFabAvoidance();
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', updateFabAvoidance, { passive: true });
      onScroll();
    },

    setupRevealObserver() {
      const els = document.querySelectorAll('.reveal');
      if (!('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'));
        return;
      }
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      els.forEach((el) => obs.observe(el));
    }
  };

  document.addEventListener('DOMContentLoaded', () => App.init());
})();

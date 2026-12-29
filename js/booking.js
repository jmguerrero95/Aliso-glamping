/**
 * Motor de Reservas Multi-Paso — ALISO Refugio de Bosque
 * Calendario personalizado, precios dinámicos (entre semana / fin de semana),
 * bloqueo por refugio, add-ons, códigos promocionales y comprobante imprimible.
 */
(function () {
  const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const addDays = (date, days) => {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    d.setDate(d.getDate() + days);
    return d;
  };
  const isoDate = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };
  const parseISO = (str) => {
    if (!str) return null;
    const parts = str.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  };

  window.BookingEngine = {
    step: 1,
    viewMonth: null,
    selectingEnd: false,
    promoInput: '',
    appliedPromo: null,
    confirmationCode: '',

    init(app) {
      this.app = app;
      const today = startOfDay(new Date());
      this.today = today;
      this.viewMonth = new Date(today.getFullYear(), today.getMonth(), 1);

      // Fechas iniciales seguras (evitar días ocupados iniciales del domo)
      if (!app.state.checkIn || !app.state.checkOut) {
        app.state.checkIn = addDays(today, 6);
        app.state.checkOut = addDays(today, 8);
      }
      // Abrir siempre el calendario en el mes de la fecha de entrada seleccionada
      this.viewMonth = new Date(app.state.checkIn.getFullYear(), app.state.checkIn.getMonth(), 1);

      this.syncHeroDates();
      this.bindEvents();
      this.render();
    },

    formatShortDate(date) {
      if (!date) return '—';
      const locale = this.app.state.lang === 'es' ? 'es-CO' : 'en-US';
      return new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(date).replace(/\./g, '');
    },

    syncHeroDates() {
      const ciBtn = document.getElementById('qbCheckInBtn');
      const coBtn = document.getElementById('qbCheckOutBtn');
      const guests = document.getElementById('qbGuests');
      const stay = document.getElementById('qbStay');
      if (ciBtn) ciBtn.textContent = this.formatShortDate(this.app.state.checkIn);
      if (coBtn) coBtn.textContent = this.formatShortDate(this.app.state.checkOut);
      if (guests) guests.value = String(this.app.state.guests);
      if (stay) stay.value = this.app.state.selectedRoomId;
    },

    bindEvents() {
      const quickForm = document.getElementById('quickBookForm');
      if (quickForm) {
        quickForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const guestsVal = Number(document.getElementById('qbGuests').value) || 2;
          const roomVal = document.getElementById('qbStay').value;
          this.app.state.guests = guestsVal;
          if (roomVal) this.app.state.selectedRoomId = roomVal;
          this.open(1);
        });
      }

      ['qbCheckInBtn', 'qbCheckOutBtn'].forEach((id) => {
        const btn = document.getElementById(id);
        if (btn) {
          btn.addEventListener('click', () => {
            const roomVal = document.getElementById('qbStay').value;
            const guestsVal = Number(document.getElementById('qbGuests').value) || 2;
            this.app.state.guests = guestsVal;
            if (roomVal) this.app.state.selectedRoomId = roomVal;
            this.open(1);
          });
        }
      });

      const guestsSelect = document.getElementById('bookingGuests');
      if (guestsSelect) {
        guestsSelect.addEventListener('change', (e) => {
          this.app.state.guests = Number(e.target.value) || 2;
          this.renderSummary();
        });
      }

      const toStep2 = document.getElementById('bookingToStep2');
      if (toStep2) {
        toStep2.addEventListener('click', () => {
          const err = document.getElementById('bookingStep1Err');
          if (!this.app.state.checkIn || !this.app.state.checkOut || this.app.state.checkOut <= this.app.state.checkIn) {
            err.textContent = this.app.t('bookErrDates');
            return;
          }
          err.textContent = '';
          this.goToStep(2);
        });
      }

      document.querySelectorAll('[data-goto-step]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.goToStep(Number(btn.dataset.gotoStep));
        });
      });

      document.getElementById('bookingStepPills').addEventListener('click', (e) => {
        const pill = e.target.closest('[data-step-pill]');
        if (!pill) return;
        const target = Number(pill.dataset.stepPill);
        if (target < this.step || (target === 2 && this.getNights() > 0)) {
          this.goToStep(target);
        }
      });

      const guestForm = document.getElementById('bookingGuestForm');
      if (guestForm) {
        guestForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleConfirm();
        });
      }
    },

    open(step = 1, roomId = null) {
      if (roomId) {
        this.app.state.selectedRoomId = roomId;
      }
      const room = this.getSelectedRoom();
      if (this.app.state.guests > room.maxGuests) {
        this.app.state.guests = room.maxGuests;
      }
      if (this.app.state.checkIn) {
        this.viewMonth = new Date(this.app.state.checkIn.getFullYear(), this.app.state.checkIn.getMonth(), 1);
      }
      this.step = step;
      this.render();
      this.app.openModal('bookingModal');
    },

    goToStep(step) {
      this.step = step;
      this.render();
      const sheet = document.querySelector('#bookingModal .modal-sheet');
      if (sheet) sheet.scrollTop = 0;
    },

    getSelectedRoom() {
      return window.SITE_DATA.accommodations.find((r) => r.id === this.app.state.selectedRoomId)
        || window.SITE_DATA.accommodations[0];
    },

    getUnavailableSet(room) {
      const set = new Set();
      (room.unavailableOffsets || []).forEach((offset) => {
        set.add(isoDate(addDays(this.today, offset)));
      });
      return set;
    },

    rangeHasBlockedDay(start, end, room) {
      const blocked = this.getUnavailableSet(room);
      let cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      while (cursor < end) {
        if (blocked.has(isoDate(cursor))) return true;
        cursor = addDays(cursor, 1);
      }
      return false;
    },

    getNights() {
      if (!this.app.state.checkIn || !this.app.state.checkOut) return 0;
      const diff = startOfDay(this.app.state.checkOut) - startOfDay(this.app.state.checkIn);
      return Math.max(0, Math.round(diff / 86400000));
    },

    computePricing() {
      const room = this.getSelectedRoom();
      const cfg = window.BRAND_CONFIG.pricing;
      const nights = this.getNights();
      const weekdayLocal = this.app.toLocal(room.priceWeekdayUSD);
      const weekendLocal = this.app.toLocal(room.priceWeekendUSD);
      let stayLocal = 0;

      if (nights > 0) {
        let cursor = startOfDay(this.app.state.checkIn);
        for (let i = 0; i < nights; i++) {
          const dow = cursor.getDay(); // 5 = Fri, 6 = Sat
          stayLocal += (dow === 5 || dow === 6) ? weekendLocal : weekdayLocal;
          cursor = addDays(cursor, 1);
        }
      }

      const extraGuests = Math.max(0, this.app.state.guests - 2);
      const extraLocal = extraGuests * nights * this.app.toLocal(cfg.extraGuestFeeUSD);

      let addonsLocal = 0;
      this.app.state.selectedAddons.forEach((id) => {
        const exp = window.SITE_DATA.experiences.find((x) => x.id === id);
        if (exp) addonsLocal += this.app.toLocal(exp.priceUSD);
      });

      const subtotalLocal = stayLocal + extraLocal + addonsLocal;
      const discountLocal = this.appliedPromo ? Math.round(subtotalLocal * (this.appliedPromo.percent / 100)) : 0;
      const netLocal = Math.max(0, subtotalLocal - discountLocal);
      const taxLocal = Math.round(netLocal * cfg.taxRate);
      const totalLocal = netLocal + taxLocal;
      const depositLocal = Math.round(totalLocal * cfg.depositRate);

      return { nights, stayLocal, extraGuests, extraLocal, addonsLocal, subtotalLocal, discountLocal, taxLocal, totalLocal, depositLocal };
    },

    render() {
      document.querySelectorAll('#bookingStepsContainer .booking-pane').forEach((pane) => {
        pane.classList.toggle('is-active', Number(pane.dataset.pane) === this.step);
      });
      document.querySelectorAll('#bookingStepPills .step-pill').forEach((pill) => {
        const n = Number(pill.dataset.stepPill);
        pill.classList.toggle('is-active', n === this.step);
        pill.classList.toggle('is-done', n < this.step);
      });

      const guestsSelect = document.getElementById('bookingGuests');
      if (guestsSelect) {
        const room = this.getSelectedRoom();
        Array.from(guestsSelect.options).forEach((opt) => {
          opt.disabled = Number(opt.value) > room.maxGuests;
        });
        guestsSelect.value = String(Math.min(this.app.state.guests, room.maxGuests));
      }

      this.renderRoomPicker();
      this.renderCalendar();
      this.renderAddons();
      this.renderSummary();
      if (this.step === 4) {
        this.renderConfirmation();
      }
      this.syncHeroDates();
    },

    renderRoomPicker() {
      const container = document.getElementById('bookingRoomPicker');
      if (!container) return;
      const lang = this.app.state.lang;
      container.innerHTML = window.SITE_DATA.accommodations.map((room) => {
        const selected = room.id === this.app.state.selectedRoomId;
        return `
          <button type="button" class="room-pick-card ${selected ? 'is-selected' : ''}" data-pick-room="${room.id}">
            <div>
              <strong>${room.name[lang]}</strong>
              <small>${room.areaM2} m² · max ${room.maxGuests} ${this.app.t('stayMaxGuests')}</small>
            </div>
            <div style="text-align:right;">
              <small>${this.app.formatPrice(room.priceWeekdayUSD)}</small>
            </div>
          </button>
        `;
      }).join('');

      container.querySelectorAll('[data-pick-room]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.app.state.selectedRoomId = btn.dataset.pickRoom;
          const room = this.getSelectedRoom();
          if (this.app.state.guests > room.maxGuests) {
            this.app.state.guests = room.maxGuests;
          }
          // Verificar que las fechas elegidas no choquen con bloqueos del nuevo refugio
          if (this.app.state.checkIn && this.app.state.checkOut &&
              this.rangeHasBlockedDay(this.app.state.checkIn, this.app.state.checkOut, room)) {
            this.app.state.checkIn = null;
            this.app.state.checkOut = null;
            this.selectingEnd = false;
          }
          this.render();
        });
      });
    },

    renderCalendar() {
      const box = document.getElementById('bookingCalendar');
      if (!box) return;
      const lang = this.app.state.lang;
      const locale = lang === 'es' ? 'es-CO' : 'en-US';
      const room = this.getSelectedRoom();
      const blocked = this.getUnavailableSet(room);

      const year = this.viewMonth.getFullYear();
      const month = this.viewMonth.getMonth();
      const rawMonthTitle = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(this.viewMonth);
      const monthTitle = rawMonthTitle.charAt(0).toUpperCase() + rawMonthTitle.slice(1);
      const firstDay = new Date(year, month, 1);
      const offset = (firstDay.getDay() + 6) % 7; // Lunes primero
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const weekdays = lang === 'es'
        ? ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']
        : ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

      const ciIso = this.app.state.checkIn ? isoDate(this.app.state.checkIn) : '';
      const coIso = this.app.state.checkOut ? isoDate(this.app.state.checkOut) : '';
      const minMonth = new Date(this.today.getFullYear(), this.today.getMonth(), 1);
      const disablePrev = this.viewMonth <= minMonth;

      let cells = '';
      for (let i = 0; i < offset; i++) cells += '<span></span>';

      for (let d = 1; d <= daysInMonth; d++) {
        const cur = new Date(year, month, d);
        const curIso = isoDate(cur);
        const isPast = cur < this.today;
        const isUnav = blocked.has(curIso);
        const dow = cur.getDay();
        const isWknd = dow === 5 || dow === 6;
        const isStart = curIso === ciIso;
        const isEnd = curIso === coIso;
        const inRange = this.app.state.checkIn && this.app.state.checkOut &&
                        cur > this.app.state.checkIn && cur < this.app.state.checkOut;

        const cls = [
          'cal-day',
          isWknd ? 'is-weekend' : '',
          isUnav ? 'is-unavailable' : '',
          inRange ? 'is-in-range' : '',
          isStart ? 'is-start' : '',
          isEnd ? 'is-end' : ''
        ].filter(Boolean).join(' ');

        cells += `<button type="button" class="${cls}" data-cal-date="${curIso}" ${isPast || isUnav ? 'disabled' : ''}>${d}</button>`;
      }

      box.innerHTML = `
        <div class="cal-head">
          <button type="button" class="cal-nav" id="calPrevBtn" ${disablePrev ? 'disabled style="opacity:0.35;cursor:not-allowed;"' : ''} aria-label="Mes anterior">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <span class="cal-title">${monthTitle}</span>
          <button type="button" class="cal-nav" id="calNextBtn" aria-label="Mes siguiente">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
        <div class="cal-weekdays">${weekdays.map((w) => `<span>${w}</span>`).join('')}</div>
        <div class="cal-grid">${cells}</div>
        <div class="cal-legend">
          <span><i class="lg-sel"></i>${this.app.t('bookLegendSelected')}</span>
          <span><i class="lg-unav"></i>${this.app.t('bookLegendUnavailable')}</span>
          <span><i class="lg-wknd"></i>${this.app.t('bookLegendWeekend')}</span>
        </div>
      `;

      const prevBtn = document.getElementById('calPrevBtn');
      if (prevBtn && !disablePrev) {
        prevBtn.addEventListener('click', () => {
          this.viewMonth = new Date(year, month - 1, 1);
          this.renderCalendar();
        });
      }
      document.getElementById('calNextBtn').addEventListener('click', () => {
        this.viewMonth = new Date(year, month + 1, 1);
        this.renderCalendar();
      });

      box.querySelectorAll('[data-cal-date]:not(:disabled)').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = parseISO(btn.dataset.calDate);
          if (!picked) return;
          document.getElementById('bookingStep1Err').textContent = '';

          if (!this.selectingEnd || !this.app.state.checkIn || picked <= this.app.state.checkIn) {
            this.app.state.checkIn = picked;
            this.app.state.checkOut = null;
            this.selectingEnd = true;
          } else if (this.rangeHasBlockedDay(this.app.state.checkIn, picked, room)) {
            this.app.state.checkIn = picked;
            this.app.state.checkOut = null;
            this.selectingEnd = true;
            this.app.toast(lang === 'es' ? 'Ese rango incluye fechas ocupadas. Elija una nueva salida.' : 'That range includes booked dates. Please pick another check-out.');
          } else {
            this.app.state.checkOut = picked;
            this.selectingEnd = false;
          }
          this.renderCalendar();
          this.renderSummary();
          this.syncHeroDates();
        });
      });
    },

    renderAddons() {
      const container = document.getElementById('bookingAddonsList');
      if (!container) return;
      const lang = this.app.state.lang;
      container.innerHTML = window.SITE_DATA.experiences.map((exp) => {
        const selected = this.app.state.selectedAddons.has(exp.id);
        return `
          <div class="addon-row ${selected ? 'is-selected' : ''}">
            <img src="${exp.image}" alt="${exp.title[lang]}" loading="lazy">
            <div>
              <h4>${exp.title[lang]}</h4>
              <small>${this.app.formatPrice(exp.priceUSD)} · ${exp.perUnit[lang]}</small>
            </div>
            <button type="button" class="addon-check" data-toggle-addon="${exp.id}" aria-pressed="${selected}" aria-label="${exp.title[lang]}">
              ${selected ? '✓' : '+'}
            </button>
          </div>
        `;
      }).join('');

      container.querySelectorAll('[data-toggle-addon]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.app.toggleAddon(btn.dataset.toggleAddon);
          this.renderAddons();
          this.renderSummary();
        });
      });
    },

    renderSummary() {
      const el = document.getElementById('bookingSummary');
      if (!el) return;
      const lang = this.app.state.lang;
      const room = this.getSelectedRoom();
      const calc = this.computePricing();
      const locale = lang === 'es' ? 'es-CO' : 'en-US';
      const fmtDate = (d) => d ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(d) : '—';
      const nightWord = calc.nights === 1 ? this.app.t('bookNightLabel') : this.app.t('bookNightsLabel');

      const addonRows = Array.from(this.app.state.selectedAddons).map((id) => {
        const exp = window.SITE_DATA.experiences.find((x) => x.id === id);
        if (!exp) return '';
        return `<div class="summary-row"><span>${exp.title[lang]}</span><strong>${this.app.formatPrice(exp.priceUSD)}</strong></div>`;
      }).join('');

      el.innerHTML = `
        <h4>${this.app.t('bookSummaryTitle')}</h4>
        <div class="summary-row"><span>${room.name[lang]}</span><strong>${room.code}</strong></div>
        <div class="summary-row"><span>${this.app.t('bookCheckInOut')}</span><strong>${fmtDate(this.app.state.checkIn)} → ${fmtDate(this.app.state.checkOut)}</strong></div>
        <div class="summary-row"><span>${this.app.t('qbGuests')}</span><strong>${this.app.state.guests}</strong></div>
        <div class="summary-divider"></div>
        <div class="summary-row"><span>${this.app.t('bookSubtotalStay')} (${calc.nights} ${nightWord})</span><strong>${this.app.formatLocalAmount(calc.stayLocal)}</strong></div>
        ${calc.extraLocal > 0 ? `<div class="summary-row"><span>${this.app.t('bookExtraGuest')} (+${calc.extraGuests})</span><strong>${this.app.formatLocalAmount(calc.extraLocal)}</strong></div>` : ''}
        ${addonRows}
        ${calc.discountLocal > 0 ? `<div class="summary-row" style="color:var(--accent-moss);"><span>${this.app.t('bookDiscount')} (${this.appliedPromo.code})</span><strong>-${this.app.formatLocalAmount(calc.discountLocal)}</strong></div>` : ''}
        <div class="summary-row"><span>${this.app.t('bookTax')}</span><strong>${this.app.formatLocalAmount(calc.taxLocal)}</strong></div>
        <div class="summary-divider"></div>
        <div class="summary-row summary-total"><span>${this.app.t('bookTotal')}</span><strong>${this.app.formatLocalAmount(calc.totalLocal)}</strong></div>
        <div class="summary-deposit"><span>${this.app.t('bookDeposit')}</span><strong>${this.app.formatLocalAmount(calc.depositLocal)}</strong></div>
        <p class="summary-tax-note">${this.app.t('bookTaxNote')}</p>

        <div class="promo-box">
          <label for="promoInput">${this.app.t('bookPromoLabel')}</label>
          <div class="promo-row">
            <input type="text" id="promoInput" value="${this.promoInput}" placeholder="${this.app.t('bookPromoPlaceholder')}">
            <button type="button" class="btn btn--outline btn--sm" id="applyPromoBtn">${this.app.t('bookPromoApply')}</button>
          </div>
          <p class="promo-msg ${this.appliedPromo ? 'is-ok' : ''}" id="promoMsg">
            ${this.appliedPromo ? (lang === 'es' ? this.appliedPromo.labelEs : this.appliedPromo.labelEn) : ''}
          </p>
        </div>
      `;

      const applyBtn = document.getElementById('applyPromoBtn');
      const inputEl = document.getElementById('promoInput');
      if (applyBtn && inputEl) {
        applyBtn.addEventListener('click', () => {
          const code = inputEl.value.trim().toUpperCase();
          this.promoInput = code;
          const match = window.BRAND_CONFIG.promoCodes[code];
          if (match) {
            this.appliedPromo = { code, ...match };
            this.renderSummary();
            this.app.toast(lang === 'es' ? match.labelEs : match.labelEn);
          } else {
            this.appliedPromo = null;
            this.renderSummary();
            const msg = document.getElementById('promoMsg');
            if (msg) {
              msg.className = 'promo-msg is-err';
              msg.textContent = this.app.t('bookPromoInvalid');
            }
          }
        });
      }
    },

    handleConfirm() {
      const nameEl = document.getElementById('guestName');
      const phoneEl = document.getElementById('guestPhone');
      const emailEl = document.getElementById('guestEmail');
      const errName = document.getElementById('errGuestName');
      const errPhone = document.getElementById('errGuestPhone');
      const errEmail = document.getElementById('errGuestEmail');

      errName.textContent = '';
      errPhone.textContent = '';
      errEmail.textContent = '';

      let ok = true;
      if (nameEl.value.trim().length < 3) {
        errName.textContent = this.app.t('bookErrName');
        ok = false;
      }
      if (phoneEl.value.trim().length < 7) {
        errPhone.textContent = this.app.t('bookErrPhone');
        ok = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
        errEmail.textContent = this.app.t('bookErrEmail');
        ok = false;
      }
      if (!ok) return;

      const suffix = Math.floor(1000 + Math.random() * 9000);
      this.confirmationCode = `ALS-${window.BRAND_CONFIG.year}-${suffix}`;
      this.lastGuest = {
        name: nameEl.value.trim(),
        phone: phoneEl.value.trim(),
        email: emailEl.value.trim(),
        notes: document.getElementById('guestNotes').value.trim()
      };
      this.goToStep(4);
    },

    renderConfirmation() {
      const box = document.getElementById('bookingConfirmCard');
      if (!box) return;
      const lang = this.app.state.lang;
      const room = this.getSelectedRoom();
      const calc = this.computePricing();
      const locale = lang === 'es' ? 'es-CO' : 'en-US';
      const fmtDate = (d) => d ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(d) : '—';
      const guest = this.lastGuest || { name: '', email: '', phone: '' };

      const waLines = [
        `Hola ${window.BRAND_CONFIG.brandName}, envío resumen de mi reserva:`,
        `Código: ${this.confirmationCode}`,
        `Refugio: ${room.name.es}`,
        `Fechas: ${fmtDate(this.app.state.checkIn)} al ${fmtDate(this.app.state.checkOut)} (${calc.nights} noches)`,
        `Huéspedes: ${this.app.state.guests}`,
        `Titular: ${guest.name}`,
        `Total estimado: ${this.app.formatLocalAmount(calc.totalLocal)}`,
        `Anticipo (30%): ${this.app.formatLocalAmount(calc.depositLocal)}`
      ].join('\n');
      const waHref = `https://wa.me/${window.BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(waLines)}`;

      box.innerHTML = `
        <div class="confirm-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><path d="M5 12l5 5L20 7"/></svg>
        </div>
        <h4>${this.app.t('bookDoneTitle')}</h4>
        <p>${this.app.t('bookDoneSub')}</p>

        <div class="confirm-code-box">
          <div>
            <small style="display:block;font-family:var(--font-mono);font-size:0.62rem;text-transform:uppercase;color:var(--ink-muted);">${this.app.t('bookDoneCode')}</small>
            <strong id="confirmCodeValue">${this.confirmationCode}</strong>
          </div>
          <button type="button" class="btn btn--outline btn--sm" id="copyBookingCode">${this.app.t('bookDoneCopy')}</button>
        </div>

        <div class="confirm-details">
          <div class="summary-row"><span>${room.name[lang]}</span><strong>${calc.nights} ${calc.nights === 1 ? this.app.t('bookNightLabel') : this.app.t('bookNightsLabel')}</strong></div>
          <div class="summary-row"><span>${this.app.t('qbCheckIn')}</span><strong>${fmtDate(this.app.state.checkIn)} · ${window.BRAND_CONFIG.contact.checkIn}</strong></div>
          <div class="summary-row"><span>${this.app.t('qbCheckOut')}</span><strong>${fmtDate(this.app.state.checkOut)} · ${window.BRAND_CONFIG.contact.checkOut}</strong></div>
          <div class="summary-row"><span>${this.app.t('bookGuestName')}</span><strong>${guest.name}</strong></div>
          <div class="summary-row"><span>${this.app.t('bookGuestEmail')}</span><strong>${guest.email}</strong></div>
          <div class="summary-row summary-total"><span>${this.app.t('bookTotal')}</span><strong>${this.app.formatLocalAmount(calc.totalLocal)}</strong></div>
          <div class="summary-row"><span>${this.app.t('bookDeposit')}</span><strong style="color:var(--accent-clay);">${this.app.formatLocalAmount(calc.depositLocal)}</strong></div>
        </div>

        <div class="confirm-actions">
          <button type="button" class="btn btn--outline" id="printReceiptBtn">${this.app.t('bookDonePrint')}</button>
          <a class="btn btn--primary" href="${waHref}" target="_blank" rel="noopener noreferrer">${this.app.t('bookDoneWa')}</a>
          <button type="button" class="btn btn--clay" data-close-modal>${this.app.t('bookDoneClose')}</button>
        </div>
      `;

      document.getElementById('copyBookingCode').addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(this.confirmationCode).catch(() => {});
        }
        this.app.toast(this.app.t('bookDoneCopied'));
      });
      document.getElementById('printReceiptBtn').addEventListener('click', () => window.print());
      box.querySelector('[data-close-modal]').addEventListener('click', () => this.app.closeAllModals());
    }
  };
})();

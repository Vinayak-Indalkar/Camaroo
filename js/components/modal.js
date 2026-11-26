// Atlassian Modal & Drawer System

export const Modal = {
  activeModal: null,
  confirmedActionDepth: 0,
  initialized: false,
  onDismiss: null,
  successTimer: null,

  isMutationAction(label) {
    return /^(save|update|create|add|delete|remove|record|register|generate|log|submit|approve|reject|confirm|launch|start|transfer|receive|pay|publish|assign|activate|deactivate|enable|disable|reset password)\b/i.test(label.trim());
  },

  init() {
    if (this.initialized) return;
    this.initialized = true;
    document.addEventListener('submit', event => {
      const form = event.target;
      if (this.confirmedActionDepth || !(form instanceof HTMLFormElement) || form.closest('#login-view-container')) return;
      const submitter = event.submitter || form.querySelector('button[type="submit"], input[type="submit"]');
      const label = submitter?.textContent?.trim() || submitter?.value || '';
      if (!this.isMutationAction(label) || !form.reportValidity()) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      this.confirm({
        title: 'Confirm Action',
        message: 'Are you sure you want to submit these changes?',
        onConfirm: () => form.requestSubmit(submitter || undefined),
        context: form
      });
    }, true);
  },

  completeAction(action, context) {
    this.confirmedActionDepth += 1;
    let result;
    try {
      result = action();
    } finally {
      this.confirmedActionDepth -= 1;
    }
    if (result === false) return;
    if (context?.isConnected) return;
    if (!document.querySelector('#erp-modal-root, #erp-drawer-root, [id^="modal-"].fixed, [role="dialog"]')) {
      this.success({});
    }
  },

  open({ title, content, footerButtons = [], buttons = [], actions = [], size = 'md', confirmActions = true, onClose = null, footerHtml = null }) {
    this.close();

    const sizeClasses = {
      xs: 'max-w-sm',
      sm: 'max-w-md',
      md: 'max-w-xl',
      lg: 'max-w-3xl',
      xl: 'w-[80vw] max-w-[80vw]',
      '2xl': 'max-w-6xl',
      '3xl': 'max-w-7xl',
      '4xl': 'max-w-[90vw]',
      full: 'max-w-[95vw]'
    };
    const modalWidthClass = sizeClasses[size] || (typeof size === 'string' && (size.startsWith('max-w-') || size.startsWith('w-')) ? size : 'max-w-xl');

    const modalEl = document.createElement('div');
    modalEl.id = 'erp-modal-root';
    modalEl.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 drawer-backdrop';
    
    const activeFooterButtons = (footerButtons && footerButtons.length > 0) ? footerButtons : ((buttons && buttons.length > 0) ? buttons : (actions || []));
    let buttonsHtml = '';
    activeFooterButtons.forEach((btn, idx) => {
      const btnType = btn.type || btn.variant || 'secondary';
      const cls = btn.class || (btnType === 'primary' 
        ? 'btn-primary px-5 py-2 rounded-full text-xs font-bold shadow-xs bg-[#00A4B7] hover:bg-[#008F9F] text-white transition-all cursor-pointer' 
        : btnType === 'danger'
        ? 'btn-danger px-5 py-2 rounded-full text-xs font-semibold shadow-xs bg-[#DE350B] hover:bg-[#BF2600] text-white transition-all cursor-pointer' 
        : 'btn-secondary px-5 py-2 rounded-full text-xs font-semibold border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#172B4D] transition-all cursor-pointer');
      buttonsHtml += `<button id="modal-btn-${idx}" type="button" class="${cls}">${btn.label || btn.text || ""}</button>`;
    });

    const isWCustom = modalWidthClass.includes('w-[');
    const widthBase = isWCustom ? '' : 'w-full';
    const inlineWidthStyle = (size === 'xl' || modalWidthClass.includes('80vw'))
      ? 'style="width: 80vw !important; max-width: 80vw !important;"'
      : '';

    modalEl.innerHTML = `
      <div class="bg-white rounded-xl shadow-2xl border border-[#DFE1E6] ${widthBase} ${modalWidthClass} flex flex-col max-h-[90vh] animate-fade-in overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="erp-modal-title" ${inlineWidthStyle}>
        <!-- Modal Header -->
        <div class="px-6 py-4 border-b border-[#DFE1E6] flex items-center justify-between bg-[#FAFBFC]" style="padding: 12px 24px !important;">
          <h3 id="erp-modal-title" class="text-base font-bold text-[#172B4D] tracking-tight">
            ${title}
          </h3>
          <button id="erp-modal-close-btn" class="dt-action-btn w-8 h-8 min-w-[32px] min-h-[32px] inline-flex items-center justify-center bg-white hover:bg-[#F0F9FF] border border-[#CBD5E1] hover:border-[#00A4B7] text-[#334155] hover:text-[#00A4B7] rounded-full transition-colors cursor-pointer select-none" aria-label="Close modal" title="Close modal">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Modal Body -->
        <div class="p-6 overflow-y-auto flex-1 text-sm text-[#172B4D]" style="padding: 24px !important;">
          ${content}
        </div>

        <!-- Modal Footer -->
        ${(activeFooterButtons.length > 0 || footerHtml) ? `
        <div id="erp-modal-footer" class="px-6 py-3.5 border-t border-[#DFE1E6] bg-[#FAFBFC] flex items-center justify-end gap-2.5">
          ${footerHtml || buttonsHtml}
        </div>
        ` : ''}
      </div>
    `;

    document.body.appendChild(modalEl);
    this.activeModal = modalEl;
    this.onDismiss = onClose;

    // Attach Close Handler
    modalEl.querySelector('#erp-modal-close-btn').addEventListener('click', () => this.close());
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) this.close();
    });

    // Attach Footer Handlers
    activeFooterButtons.forEach((btn, idx) => {
      const btnEl = modalEl.querySelector(`#modal-btn-${idx}`);
      if (btnEl && btn.onClick) {
        btnEl.addEventListener('click', () => {
          const action = () => btn.onClick(this);
          if (!confirmActions || this.confirmedActionDepth || !this.isMutationAction(btn.label || btn.text || "")) {
            action();
            return;
          }
          const form = modalEl.querySelector('form');
          if (form && !form.reportValidity()) return;
          this.confirm({
            title: 'Confirm Action',
            message: 'Are you sure you want to apply these changes?',
            isDestructive: btn.type === 'danger',
            onConfirm: action,
            context: modalEl
          });
        });
      }
    });

    // Keydown escape
    const escHandler = (e) => {
      if (e.key === 'Escape') {
        this.close();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);
  },

  show(titleOrOptions, content, size = 'md') {
    if (typeof titleOrOptions === 'object' && titleOrOptions !== null) {
      this.open(titleOrOptions);
    } else {
      this.open({ title: titleOrOptions, content, size });
    }
  },

  close() {
    if (this.successTimer) {
      clearTimeout(this.successTimer);
      this.successTimer = null;
    }
    const existing = document.getElementById('erp-modal-root');
    if (existing) existing.remove();
    this.activeModal = null;
    const dismiss = this.onDismiss;
    this.onDismiss = null;
    if (dismiss) dismiss();
  },

  // Slide-in Drawer from Right (e.g. for Lot Traceability, Batch Audit, Shipment Details)
  openDrawer({ title, subtitle, content, width = 'w-full md:w-[680px]', footerContent = null }) {
    this.closeDrawer();

    const drawerEl = document.createElement('div');
    drawerEl.id = 'erp-drawer-root';
    drawerEl.className = 'fixed inset-0 z-50 flex justify-end drawer-backdrop';

    drawerEl.innerHTML = `
      <div class="bg-white h-full shadow-2xl border-l border-[#DFE1E6] ${width} flex flex-col drawer-panel transform transition-transform duration-300 translate-x-full">
        <!-- Drawer Header -->
        <div class="px-6 py-4 border-b border-[#DFE1E6] flex items-center justify-between bg-[#FAFBFC]" style="padding: 12px 24px !important;">
          <div>
            <h3 id="erp-confirm-title" class="text-base font-bold text-[#172B4D]">${title}</h3>
            ${subtitle ? `<p class="text-xs text-[#5E6C84] mt-0.5">${subtitle}</p>` : ''}
          </div>
          <button id="erp-drawer-close-btn" class="text-[#6B778C] hover:text-[#172B4D] p-1.5 rounded hover:bg-[#EBECF0] transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <!-- Drawer Content -->
        <div class="p-6 overflow-y-auto flex-1 text-sm text-[#172B4D]" style="padding: 24px !important;">
          ${content}
        </div>

        <!-- Optional Footer -->
        ${footerContent ? `<div class="px-6 py-3.5 border-t border-[#DFE1E6] bg-[#FAFBFC] flex items-center justify-end gap-2.5">${footerContent}</div>` : ''}
      </div>
    `;

    document.body.appendChild(drawerEl);
    setTimeout(() => {
      const panel = drawerEl.querySelector('.drawer-panel');
      if (panel) panel.classList.remove('translate-x-full');
    }, 10);

    drawerEl.querySelector('#erp-drawer-close-btn').addEventListener('click', () => this.closeDrawer());
    drawerEl.addEventListener('click', (e) => {
      if (e.target === drawerEl) this.closeDrawer();
    });
  },

  closeDrawer() {
    const existing = document.getElementById('erp-drawer-root');
    if (existing) {
      const panel = existing.querySelector('.drawer-panel');
      if (panel) panel.classList.add('translate-x-full');
      setTimeout(() => existing.remove(), 250);
    }
  },

  // Confirmation Dialog (Centered Card Popup matching Enterprise Design System)
  confirm({ title = 'Confirm Action', message, confirmText = 'Confirm', confirmLabel = null, cancelText = 'Cancel', isDestructive = false, type = 'primary', onConfirm, context = null }) {
    const finalConfirmText = confirmLabel || confirmText;
    const finalIsDestructive = Boolean(isDestructive || type === 'danger');

    if (this.confirmedActionDepth) {
      if (onConfirm) onConfirm();
      return;
    }
    const previous = document.getElementById('erp-modal-root');
    const previousDismiss = this.onDismiss;
    if (previous) previous.remove();
    this.activeModal = null;
    this.onDismiss = null;
    const restore = () => {
      if (!previous) return;
      document.body.appendChild(previous);
      this.activeModal = previous;
      this.onDismiss = previousDismiss;
    };

    const modalEl = document.createElement('div');
    modalEl.id = 'erp-modal-root';
    modalEl.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 drawer-backdrop';

    const iconBg = finalIsDestructive ? 'bg-[#FFEBE6] text-[#DE350B]' : 'bg-[#E0F2FE] text-[#00A4B7]';
    const iconSvg = finalIsDestructive
      ? `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>`
      : `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`;

    modalEl.innerHTML = `
      <div class="bg-white rounded-xl shadow-2xl border border-[#DFE1E6] w-full max-w-md flex flex-col animate-fade-in overflow-hidden text-center p-6">
        <div class="w-12 h-12 rounded-full ${iconBg} mx-auto flex items-center justify-center mb-3 shadow-xs">
          ${iconSvg}
        </div>
        
        <h3 class="text-base font-extrabold text-[#172B4D] mb-1.5">${title}</h3>
        <p id="erp-confirm-msg" class="text-xs text-[#5E6C84] leading-relaxed">${message}</p>

        <div class="mt-5 flex items-center justify-center gap-3">
          <button id="modal-confirm-cancel-btn" type="button" class="btn-secondary w-full py-2.5 rounded-full text-xs font-semibold border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#172B4D] transition-all cursor-pointer">
            ${cancelText}
          </button>
          <button id="modal-confirm-ok-btn" type="button" class="${finalIsDestructive ? 'btn-danger bg-[#DE350B] hover:bg-[#BF2600]' : 'btn-primary bg-[#00A4B7] hover:bg-[#008F9F]'} w-full py-2.5 rounded-full text-xs font-bold text-white shadow-xs hover:shadow cursor-pointer transition-all">
            ${finalConfirmText}
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modalEl);
    this.activeModal = modalEl;

    const handleCancel = () => {
      modalEl.remove();
      this.activeModal = null;
      restore();
    };

    const handleConfirm = () => {
      modalEl.remove();
      this.activeModal = null;
      restore();
      if (onConfirm) this.completeAction(onConfirm, context || previous);
    };

    modalEl.querySelector('#modal-confirm-cancel-btn').addEventListener('click', handleCancel);
    modalEl.querySelector('#modal-confirm-ok-btn').addEventListener('click', handleConfirm);
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) handleCancel();
    });
  },

  // Action Success / Submitted / Saved / Edited Confirmation Popup (Auto-closes after 5 seconds)
  success({ title = 'Action Completed Successfully', message = 'The record has been processed and saved.', details = null, buttonText = 'OK', onConfirm = null }) {
    this.close();

    const modalEl = document.createElement('div');
    modalEl.id = 'erp-modal-root';
    modalEl.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 drawer-backdrop';

    modalEl.innerHTML = `
      <div class="bg-white rounded-xl shadow-2xl border border-[#DFE1E6] w-full max-w-md flex flex-col animate-fade-in overflow-hidden text-center p-6">
        <div class="w-12 h-12 rounded-full bg-[#E3FCEF] text-[#006644] mx-auto flex items-center justify-center mb-3 shadow-xs">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
        </div>
        
        <h3 class="text-base font-extrabold text-[#172B4D] mb-1.5">${title}</h3>
        <p id="erp-confirm-msg" class="text-xs text-[#5E6C84] leading-relaxed">${message}</p>

        <div class="mt-5 flex justify-center">
          <button id="modal-success-btn" class="btn-primary w-full py-2.5 rounded-full text-xs font-bold shadow-xs hover:shadow cursor-pointer">
            ${buttonText}
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modalEl);
    this.activeModal = modalEl;

    const handleDismiss = () => {
      if (this.successTimer) {
        clearTimeout(this.successTimer);
        this.successTimer = null;
      }
      this.close();
      if (onConfirm) onConfirm();
    };

    const btn = modalEl.querySelector('#modal-success-btn');
    if (btn) {
      btn.addEventListener('click', handleDismiss);
    }

    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) handleDismiss();
    });

    // Auto-close popup automatically after 5 seconds across overall application
    this.successTimer = setTimeout(() => {
      if (this.activeModal === modalEl && document.getElementById('erp-modal-root') === modalEl) {
        handleDismiss();
      }
    }, 5000);
  },

  // Alert / Info Dialog matching Enterprise Card Popup Design System
  alert({ title = 'Notice', message = '', buttonText = 'OK', type = 'info', onConfirm = null }) {
    this.close();

    const modalEl = document.createElement('div');
    modalEl.id = 'erp-modal-root';
    modalEl.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 drawer-backdrop';

    const isWarning = type === 'warning';
    const isDanger = type === 'danger' || type === 'error';
    const iconBg = isDanger ? 'bg-[#FFEBE6] text-[#DE350B]' : (isWarning ? 'bg-[#FFFAE6] text-[#FF8B00]' : 'bg-[#E0F2FE] text-[#00A4B7]');
    const iconSvg = isDanger 
      ? `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`
      : `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;

    modalEl.innerHTML = `
      <div class="bg-white rounded-xl shadow-2xl border border-[#DFE1E6] w-full max-w-md flex flex-col animate-fade-in overflow-hidden text-center p-6">
        <div class="w-12 h-12 rounded-full ${iconBg} mx-auto flex items-center justify-center mb-3 shadow-xs">
          ${iconSvg}
        </div>
        
        <h3 class="text-base font-extrabold text-[#172B4D] mb-1.5">${title}</h3>
        <p id="erp-confirm-msg" class="text-xs text-[#5E6C84] leading-relaxed">${message}</p>

        <div class="mt-5 flex justify-center">
          <button id="modal-alert-btn" class="btn-primary w-full py-2.5 rounded-full text-xs font-bold shadow-xs hover:shadow cursor-pointer">
            ${buttonText}
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modalEl);
    this.activeModal = modalEl;

    const handleDismiss = () => {
      this.close();
      if (onConfirm) onConfirm();
    };

    const btn = modalEl.querySelector('#modal-alert-btn');
    if (btn) btn.addEventListener('click', handleDismiss);
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) handleDismiss();
    });
  }
};

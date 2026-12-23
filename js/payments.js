/**
 * AMABELLEPEAU — Payment Configuration (v5.0 Unified)
 * ====================================================
 * Payment gateway links and handlers for Wave, Orange Money, and WhatsApp.
 * Direct merchant QR/redirect links for Abidjan, Côte d'Ivoire.
 * Recipient phone: +225 07 58 60 52 73
 */

const PAYMENT_CONFIG = {
  /**
   * Wave Merchant Payment Link
   * Redirects customer to Wave app to complete payment
   */
  wave: {
    name: 'Wave CI',
    label: 'Payer avec Wave',
    description: 'Paiement sans frais instantané avec Wave',
    link: 'https://pay.wave.com/m/M_ci_1F_--SCMirUC/c/ci/',
    color: '#1E90FF',
    icon: '🌊',
    logo: 'WAVE',
  },

  /**
   * Orange Money Merchant Payment Link
   * Redirects customer to Orange Money to complete payment
   */
  orangeMoney: {
    name: 'Orange Money CI',
    label: 'Payer avec Orange Money',
    description: 'Paiement sécurisé via compte Orange Money',
    link: 'https://multi.app.orange-money.com/app/v1/kapptivate/qrcode/odyssee/?id=codgen51-68692f6d78d84349b91a11cc1bcaa701&v=1',
    color: '#FF6600',
    icon: '🟠',
    logo: 'OM',
  },

  /**
   * WhatsApp Business direct checkout
   */
  whatsapp: {
    name: 'WhatsApp Business',
    label: 'Commander & Valider via WhatsApp',
    description: 'Finalisez directement votre commande avec notre conseiller sur WhatsApp',
    link: 'https://wa.me/message/7WLTTOQEZZJPC1',
    phone: '+2250758605273',
    color: '#25D366',
    icon: '💬',
    logo: 'WA',
  },
};

/**
 * Initiates payment with the selected provider.
 * Opens the payment link / WhatsApp in a new tab.
 * Shows the confirmation prompt modal for seamless order finalization.
 *
 * @param {string} method - 'wave' | 'orangeMoney' | 'whatsapp'
 * @param {Object} orderData - { orderNumber, total, items, customerName, phone, address, deliveryMethod }
 */
function initiatePayment(method, orderData) {
  const config = PAYMENT_CONFIG[method] || PAYMENT_CONFIG.whatsapp;

  // Save order to localStorage for confirmation and tracking
  try {
    localStorage.setItem('pendingOrder', JSON.stringify({
      ...orderData,
      paymentMethod: method,
      paymentLabel: config.name,
      status: 'pending_payment',
      createdAt: new Date().toISOString(),
    }));
  } catch (e) {}

  let targetUrl = config.link;
  // For WhatsApp, build pre-filled message sent to official WhatsApp Business number
  if (method === 'whatsapp') {
    const message = buildWhatsAppMessage({ ...orderData, paymentLabel: config.name });
    const phoneDigits = String(config.phone || '+2250758605273').replace(/[^0-9]/g, '');
    targetUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
  }

  window.open(targetUrl, '_blank', 'noopener');

  // Show the payment confirmation UI prompt
  showPaymentConfirmationPrompt(method, orderData, targetUrl);
}

/**
 * Builds a clean, professional WhatsApp order recap message.
 */
function buildWhatsAppMessage(orderData) {
  const items = (orderData.items || [])
    .map(item => `• ${item.name} (x${item.qty || item.quantity || 1}) — ${formatXOF(item.price * (item.qty || item.quantity || 1))}`)
    .join('\n');

  return `🌿 *COMMANDE AMABELLEPEAU* — Réf: ${orderData.orderNumber}
----------------------------------------
👤 *Client :* ${orderData.customerName || 'Client'}
📱 *Téléphone :* ${orderData.phone || 'Non renseigné'}
📍 *Adresse :* ${orderData.address || 'Abidjan'}
🚚 *Mode :* ${orderData.deliveryMethod || 'Livraison Abidjan'}
💳 *Paiement :* ${orderData.paymentLabel || 'WhatsApp / Mobile Money'}
----------------------------------------
📦 *DÉTAIL DU PANIER :*
${items}
----------------------------------------${orderData.promoCode ? `\n🏷️ *Code Promo (${orderData.promoCode}) :* -${formatXOF(orderData.discount || 0)}` : ''}
💰 *TOTAL À PAYER :* ${formatXOF(orderData.total || 0)}
----------------------------------------
Merci de me confirmer la disponibilité et le créneau de livraison ! ✨`;
}

/**
 * Shows modal prompting user to confirm they've completed payment.
 */
function showPaymentConfirmationPrompt(method, orderData, targetUrl) {
  const config = PAYMENT_CONFIG[method] || PAYMENT_CONFIG.whatsapp;
  const modal = document.getElementById('payment-confirmation-modal');
  if (modal) {
    const iconEl = modal.querySelector('#paymentModalIcon');
    const titleEl = modal.querySelector('#paymentModalTitle');
    const descEl = modal.querySelector('#paymentModalDesc');
    const confirmBtnTextEl = modal.querySelector('#paymentModalConfirmText');
    const reopenEl = modal.querySelector('#paymentModalReopenLink');

    if (method === 'whatsapp') {
      if (iconEl) iconEl.textContent = '💬';
      if (titleEl) titleEl.textContent = 'Commande prête sur WhatsApp !';
      if (descEl) {
        descEl.innerHTML = 'Une fenêtre WhatsApp s\'est ouverte avec votre panier pré-rempli vers notre conseillère (<strong style="color: var(--color-black);">+225 07 58 60 52 73</strong>).<br>Envoyez le message puis cliquez sur le bouton ci-dessous pour enregistrer votre commande et obtenir votre facture PDF.';
      }
      if (confirmBtnTextEl) confirmBtnTextEl.textContent = 'J\'ai envoyé ma commande sur WhatsApp';
      if (reopenEl) {
        reopenEl.href = targetUrl || config.link;
        reopenEl.style.display = 'inline-flex';
      }
    } else {
      if (iconEl) iconEl.textContent = '💳';
      if (titleEl) titleEl.textContent = 'Paiement en cours...';
      if (descEl) {
        descEl.innerHTML = `Une fenêtre sécurisée s'est ouverte pour effectuer le paiement via <strong class="payment-method-name" style="color: var(--color-black);">${config.name}</strong>.<br>Une fois votre transaction approuvée dans l'application, cliquez sur le bouton ci-dessous pour valider votre commande.`;
      }
      if (confirmBtnTextEl) confirmBtnTextEl.textContent = 'J\'ai effectué le paiement';
      if (reopenEl) {
        reopenEl.href = targetUrl || config.link;
        reopenEl.style.display = 'inline-flex';
      }
    }

    const nameEl = modal.querySelector('.payment-method-name');
    if (nameEl) nameEl.textContent = config.name;
    modal.classList.add('active');
  }
}

/**
 * Formats a number as XOF currency string.
 * e.g. 3500 → "3 500 XOF"
 */
function formatXOF(amount) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(amount) + ' XOF';
}

/**
 * Generates a unique order number.
 */
function generateOrderNumber() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ABP-${ts}${rand}`;
}

// Export for window and module use
if (typeof window !== 'undefined') {
  window.PAYMENT_CONFIG = PAYMENT_CONFIG;
  window.initiatePayment = initiatePayment;
  window.buildWhatsAppMessage = buildWhatsAppMessage;
  window.formatXOF = formatXOF;
  window.generateOrderNumber = generateOrderNumber;
}

if (typeof module !== 'undefined') {
  module.exports = { PAYMENT_CONFIG, initiatePayment, buildWhatsAppMessage, formatXOF, generateOrderNumber };
}

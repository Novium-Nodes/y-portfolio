import { CONTACT } from '../site-config.js';
/* =========================================================================
   Contact Form Handling (WhatsApp-only)
   ========================================================================= */
function handleContactSubmit(e) {
  e.preventDefault();

  if (window.glitchCompanion) {
    window.glitchCompanion.triggerCelebration();
  } else if (typeof window !== 'undefined' && window.soundEngine) {
    window.soundEngine.playSuccess();
  }

  sendViaWhatsAppPrefill();
}

function sendViaWhatsAppPrefill() {
  const name = document.getElementById('contactName').value.trim();
  const service = document.getElementById('contactService').value;
  const message = document.getElementById('contactMessage').value.trim();
  const text = encodeURIComponent(
    `Hello Youssif,\nMy name is ${name}.\nI am interested in: *${service}*.\n\nProject Overview:\n${message}`
  );

  window.open(`https://wa.me/${CONTACT.whatsappDigits}?text=${text}`, '_blank', 'noopener,noreferrer');
}

export { handleContactSubmit, sendViaWhatsAppPrefill };
if (typeof window !== 'undefined') {
  window.handleContactSubmit = handleContactSubmit;
  window.sendViaWhatsAppPrefill = sendViaWhatsAppPrefill;
}

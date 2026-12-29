/* =========================================================
   MPL PHOTOGRAPHY - CENTRAL CONFIGURATION FILE
   Yahan sirf ek jagah WhatsApp number aur auto-fill message set karein.
   Page ke sabhi buttons aur images isi ek number aur ek hi message par
   WhatsApp redirect karenge.
   ========================================================= */

const SITE_CONFIG = {
  brandName: "MPL Photography",
  tagline: "Your Moments, Beautifully Remembered",

  // 1. WhatsApp Number (Country code ke sath, bina '+' ya space ke)
  whatsappNumber: "9100000000",

  // 2. Single Auto-Fill WhatsApp Message (Sabhi buttons & images ke liye ek hi)
  defaultMessage: "Hello! I Want !D.",

  // 3. Email & Studio Address (Koi phone number show nahi hoga)
  email: "hello@mplphotography.in",
  address: "BTM Layout 2nd Stage, Bengaluru, Karnataka",
  workingHours: "Mon - Sun: 10:00 AM - 8:30 PM",

  // 4. Social Media Links
  social: {
    instagram: "https://instagram.com/mplphotography",
    facebook: "https://facebook.com/mplphotography",
    youtube: "https://youtube.com/@mplphotography"
  }
};

// Helper function to generate WhatsApp URL dynamically using single config
function getWhatsAppUrl() {
  const cleanNumber = String(SITE_CONFIG.whatsappNumber).replace(/[^0-9]/g, "");
  const message = encodeURIComponent(SITE_CONFIG.defaultMessage);
  // return `https://wa.me/${cleanNumber}?text=${message}`;
   return `https://dgxservice.site/mplphotography`;
}

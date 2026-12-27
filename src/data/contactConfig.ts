/**
 * Centralized Contact & Communication Configuration for Himvara Property Uttarakhand
 * Clearly distinguishes confirmed official business details from pending client confirmations.
 */
export const CONTACT_CONFIG = {
  // Verified official business identity
  businessName: 'Himvara Property Uttarakhand',
  
  // Confirmed official business contact number
  primaryPhone: '+919125272460',
  secondaryPhone: '+919125272460',
  displayPhones: '+91 91252 72460',
  whatsappNumber: '919125272460',
  displayWhatsApp: '+91 91252 72460',

  // Pending official business email confirmation (avoid fabricated email addresses)
  email: null as string | null,
  displayEmailNotice: 'hello@yugark.in',

  // Primary physical location
  address: 'Rudrapur, Udham Singh Nagar, Uttarakhand, India',
  city: 'Rudrapur',
  state: 'Uttarakhand',
  district: 'Udham Singh Nagar',
  timing: 'Available on Call / WhatsApp',
  displayTiming: 'Available on Call / WhatsApp',

  // Confirmed social media from profile
  instagramUrl: 'https://www.instagram.com/yugark.in/',
  instagramHandle: '@yugark.in',
  youtubeUrl: 'https://yugark.in',

  // Verification status flags
  isPhoneConfirmed: true,
  isWhatsAppConfirmed: true,
  isEmailConfirmed: false,
  isAddressConfirmed: false, // General region confirmed (Rudrapur, Udham Singh Nagar); exact office address pending client confirmation
  isTimingConfirmed: false, // Operating hours unverified; pending client confirmation
  isSocialInstagramConfirmed: true,
  isSocialYoutubeLinked: true,

  // Native phone dialer link
  getTelLink: (phone = '+919125272460') => `tel:${phone.replace(/\s+/g, '')}`,

  // WhatsApp enquiry link with pre-filled, URI-encoded message
  getWhatsAppLink: (propertyTitle?: string, propertyLocation?: string) => {
    let message = 'Hello Himvara Property Uttarakhand, I would like to enquire about properties in Rudrapur, Uttarakhand.';
    if (propertyTitle) {
      message = `Hello Himvara Property Uttarakhand, I am interested in "${propertyTitle}"${propertyLocation ? ` in ${propertyLocation}` : ''}. Please share complete details, location, and schedule a site visit.`;
    }
    return `https://wa.me/919125272460?text=${encodeURIComponent(message)}`;
  },
};

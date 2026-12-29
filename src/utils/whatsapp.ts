export const WHATSAPP_NUMBER = '919416326799';
export const DISPLAY_PHONE = '9416326799';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_TEL_URL = `tel:+${WHATSAPP_NUMBER}`;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${WHATSAPP_BASE_URL}?text=${encoded}`;
}

export interface ContactEnquiryPayload {
  name: string;
  service: string;
  details: string;
}

export function buildContactWhatsAppMessage({
  name,
  service,
  details,
}: ContactEnquiryPayload): string {
  const cleanName = name.trim();
  const cleanService = service.trim();
  const cleanDetails = details.trim();

  const lines = [
    'Hello Vanshvio! I would like to discuss a project.',
    '',
    `Name: ${cleanName}`,
    `Service Required: ${cleanService}`,
  ];

  if (cleanDetails) {
    lines.push(`Project Details: ${cleanDetails}`);
  }

  lines.push('', 'Please share the details and pricing.');
  return lines.join('\n');
}

export function buildContactWhatsAppUrl(payload: ContactEnquiryPayload): string {
  return buildWhatsAppUrl(buildContactWhatsAppMessage(payload));
}

export const GENERAL_PROJECT_URL = buildWhatsAppUrl(
  'Hello Vanshvio! I would like to start a digital project for my brand. Please share how we can get started.'
);

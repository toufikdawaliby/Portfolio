export const CONTACT_CONFIG = {
  /**
   * Optional HTTP POST endpoint (e.g. Formspree or Web3Forms) for silent
   * in-browser form submission. Configure via `.env`:
   *   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
   *
   * When left empty, the contact form validates input and dispatches a
   * pre-filled mailto: draft to `toufikdawaliby@gmail.com` while clearly
   * documenting what environment variable enables direct API submission.
   */
  endpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '',
  recipientEmail: 'toufikdawaliby@gmail.com',
};

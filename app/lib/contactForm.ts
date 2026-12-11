export const NAME_MAX_LENGTH = 100;
export const EMAIL_MAX_LENGTH = 254;
export const MESSAGE_MAX_LENGTH = 2000;
export const MESSAGE_COUNTER_THRESHOLD = 1800;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactField = "name" | "email" | "message";
export type ContactFormValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_FIELDS: ContactField[] = ["name", "email", "message"];

export function validateContactField(field: ContactField, value: string) {
  const trimmed = value.trim();

  if (field === "name") {
    if (!trimmed) return "Please add your name.";
    if (trimmed.length > NAME_MAX_LENGTH) return `Please keep your name under ${NAME_MAX_LENGTH} characters.`;
  }

  if (field === "email") {
    if (!trimmed) return "Please add your email so I can reply.";
    if (trimmed.length > EMAIL_MAX_LENGTH || !EMAIL_RE.test(trimmed)) {
      return "That email looks incomplete. It needs an @ and a domain, like name@example.com.";
    }
  }

  if (field === "message") {
    if (!trimmed) return "Please add a message.";
    if (trimmed.length > MESSAGE_MAX_LENGTH) return "Please keep your message under 2,000 characters.";
  }

  return undefined;
}

export function validateContactForm(values: ContactFormValues) {
  const errors: ContactErrors = {};
  for (const field of CONTACT_FIELDS) {
    const error = validateContactField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

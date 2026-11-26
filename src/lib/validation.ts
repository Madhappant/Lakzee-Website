export function validatePhone(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "Mobile number is required.";

  const normalized = trimmed.replace(/[\s-]/g, "");

  if (!/^(?:\+91)?[6-9]\d{9}$/.test(normalized)) {
    return "Please enter a valid 10-digit Indian mobile number.";
  }

  return "";
}

export function validateEmail(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "Email address is required.";

  if (trimmed.includes("..")) {
    return "Please enter a valid email address.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Please enter a valid email address.";
  }

  return "";
}

export function validateName(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "Please enter your full name.";
  if (trimmed.length < 2) return "Please enter your full name.";
  if (trimmed.length > 50) return "Name is too long.";
  if (/^\d+$/.test(trimmed)) return "Please enter a valid name."; // reject numbers only

  return "";
}

export function validateMessage(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "Please enter a message.";
  if (trimmed.length < 5) return "Please enter a more descriptive message.";
  if (trimmed.length > 1000)
    return "Message is too long (max 1000 characters).";

  return "";
}

export function validateDate(raw: string): string {
  if (!raw) return "Please select a valid start date.";

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!match) return "Please select a valid start date.";

  const selectedDate = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  );
  if (Number.isNaN(selectedDate.getTime())) {
    return "Please select a valid start date.";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    return "Start date cannot be in the past.";
  }

  return "";
}

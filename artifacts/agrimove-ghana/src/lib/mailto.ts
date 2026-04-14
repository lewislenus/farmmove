type MailtoDraft = {
  to: string;
  subject: string;
  lines: string[];
};

export function createMailtoUrl({ to, subject, lines }: MailtoDraft) {
  const body = lines.filter(Boolean).join("\n");
  const params = new URLSearchParams({
    subject,
    body,
  });

  return `mailto:${to}?${params.toString()}`;
}

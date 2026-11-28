/** Monta o link do WhatsApp apenas quando há algum dígito de telefone. */
export function buildWhatsAppUrl(phone: string, title: string): string | null {
  const digits = phone.replace(/\D/g, "");

  if (!digits) return null;

  const message = encodeURIComponent(
    `Olá, vi a oportunidade ${title} no LIA e gostaria de saber mais.`,
  );

  return `https://wa.me/${digits}?text=${message}`;
}

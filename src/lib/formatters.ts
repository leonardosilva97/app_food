export function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatCep(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  return digits.replace(/(\d{5})(\d{3})/, '$1-$2');
}

export function normalizeCep(value: string) {
  return value.replace(/\D/g, '').slice(0, 8);
}

export function normalizePhone(value: string) {
  return value.replace(/\D/g, '').slice(0, 11);
}

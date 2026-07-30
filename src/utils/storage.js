export const K = {
  session: 'keapy_session',
  users: 'keapy_users',
  products: 'keapy_products',
  documents: 'keapy_documents',
  commercial: 'keapy_commercial',
  profile: 'keapy_profile',
};
export function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}
export function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

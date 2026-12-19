export const HOME_SECTIONS = [
  { id: 'about', label: 'About', path: '/about' },
  { id: 'lab', label: 'My Lab', path: '/lab' },
  { id: 'vault', label: 'My Vault', path: '/vault' },
  { id: 'contact', label: 'Contact', path: '/contact' },
] as const;

export type HomeSectionId = (typeof HOME_SECTIONS)[number]['id'];

export function getHomeSectionById(id: string) {
  return HOME_SECTIONS.find((section) => section.id === id);
}

export function getHomeSectionByPath(pathname: string) {
  return HOME_SECTIONS.find((section) => section.path === pathname);
}

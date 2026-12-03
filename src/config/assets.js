// Images, PDFs etc. live in /public with their ORIGINAL file names (spaces and all),
// so nothing had to be renamed. This builds a safe URL for them.
export const asset = (name) => import.meta.env.BASE_URL + encodeURI(name);

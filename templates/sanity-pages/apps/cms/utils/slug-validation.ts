export function isValidSlug(slug: string | undefined) {
  // Regular expression to match a valid slug
  const regex = new RegExp(/^(?=.*[a-z]{3,})[a-z0-9]+(?:-[a-z0-9]+)*$/);

  return !!slug && regex.test(slug);
}

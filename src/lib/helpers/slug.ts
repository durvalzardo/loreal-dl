export const createSlug = (text: string): string => {
  const transformed = text
    .toLocaleLowerCase()
    .replace(/[àâäãá]/g, 'a')
    .replace(/[èêëé]/g, 'e')
    .replace(/[ìïîí]/g, 'i')
    .replace(/[òôöõó]/g, 'o')
    .replace(/[ùüûú]/g, 'u')
    .replace(/[ç]/g, 'c')
    .replace(/[ñ]/g, 'n')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/ +/g, '-');

  return transformed;
};

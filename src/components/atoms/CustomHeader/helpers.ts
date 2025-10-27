export const getInitials = (name: string): string => {
  const parts = name.trim().split(" ");
  return parts.map((p) => p[0].toUpperCase()).join("");
};

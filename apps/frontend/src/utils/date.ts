export const getCurrentMonthValue = () => new Date().toISOString().slice(0, 7);

export const formatMonthInput = (value: string) => {
  if (!value) {
    return "All months";
  }

  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric"
  }).format(new Date(year, month - 1, 1));
};

export const formatDateLabel = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric"
  }).format(new Date(value));


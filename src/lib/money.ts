/** 1,899 → "₹1,899". */
export const rupees = (n: number) =>
  `₹${new Intl.NumberFormat("en-IN").format(n)}`;

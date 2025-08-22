interface Goods {
  readonly id: number;
  title: string;
  description?: string;
}
const product: Goods = {
  id: 1,
  title: "Tablet",
  description: "Compact and fast",
};

console.log(`Product: ${JSON.stringify(product)}`);

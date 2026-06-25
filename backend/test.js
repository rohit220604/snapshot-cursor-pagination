const prisma = require("./src/lib/prisma");

async function main() {
  const product = await prisma.product.create({
    data: {
      name: "MacBook Pro",
      category: "Electronics",
      price: 199999,
    },
  });

  console.log(product);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
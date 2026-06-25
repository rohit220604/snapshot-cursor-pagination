const prisma = require("../lib/prisma");

function formatProduct(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price.toNumber(),
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

async function createProduct({ name, category, price }) {
  const product = await prisma.product.create({
    data: {
      name,
      category,
      price,
    },
  });

  return formatProduct(product);
}

async function updateProduct(id, data) {
  const existingProduct = await prisma.product.findUnique({
    where: { id },
  });

  if (!existingProduct) {
    return null;
  }

  const product = await prisma.product.update({
    where: { id },
    data,
  });

  return formatProduct(product);
}

function buildListProductsWhere({
  snapshotTime,
  category,
  cursorUpdatedAt,
  cursorId,
}) {
  const conditions = [{ updatedAt: { lte: snapshotTime } }];

  if (category) {
    conditions.push({ category });
  }

  if (cursorUpdatedAt && cursorId) {
    conditions.push({
      OR: [
        { updatedAt: { lt: cursorUpdatedAt } },
        {
          updatedAt: cursorUpdatedAt,
          id: { lt: cursorId },
        },
      ],
    });
  }

  return { AND: conditions };
}

async function listProducts({
  limit,
  category,
  snapshotTime,
  cursorUpdatedAt,
  cursorId,
}) {
  const products = await prisma.product.findMany({
    where: buildListProductsWhere({
      snapshotTime,
      category,
      cursorUpdatedAt,
      cursorId,
    }),
    orderBy: [{ updatedAt: "desc" }, { id: "desc" }],
    take: limit + 1,
  });

  const hasMore = products.length > limit;
  const page = hasMore ? products.slice(0, limit) : products;
  const data = page.map(formatProduct);

  const pagination = {
    limit,
    hasMore,
    snapshotTime: snapshotTime.toISOString(),
  };

  if (hasMore) {
    const lastProduct = page[page.length - 1];

    pagination.nextCursor = {
      cursorUpdatedAt: lastProduct.updatedAt.toISOString(),
      cursorId: lastProduct.id,
    };
  }

  return { data, pagination };
}

module.exports = {
  createProduct,
  updateProduct,
  listProducts,
};

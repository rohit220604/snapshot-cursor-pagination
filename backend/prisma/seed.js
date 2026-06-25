require("dotenv").config();

const { randomUUID } = require("crypto");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const TOTAL_PRODUCTS = 200_000;
const BATCH_SIZE = 5_000;

const CATEGORIES = [
  "Electronics",
  "Books",
  "Clothing",
  "Home",
  "Sports",
  "Beauty",
  "Toys",
  "Automotive",
  "Groceries",
  "Furniture",
];

const ADJECTIVES = [
  "Wireless",
  "Premium",
  "Compact",
  "Ergonomic",
  "Portable",
  "Smart",
  "Classic",
  "Modern",
  "Ultra",
  "Pro",
  "Essential",
  "Deluxe",
  "Lightweight",
  "Durable",
  "Adjustable",
  "Rechargeable",
  "Waterproof",
  "Stylish",
  "Eco",
  "Digital",
];

const NOUNS = [
  "Mouse",
  "Chair",
  "Keyboard",
  "Headphones",
  "Lamp",
  "Backpack",
  "Bottle",
  "Watch",
  "Speaker",
  "Monitor",
  "Desk",
  "Notebook",
  "Jacket",
  "Sneakers",
  "Blender",
  "Camera",
  "Tablet",
  "Router",
  "Sofa",
  "Microwave",
  "Helmet",
  "Sunglasses",
  "Wallet",
  "Toaster",
  "Vacuum",
];

const TWO_YEARS_MS = 2 * 365 * 24 * 60 * 60 * 1000;
const MIN_PRICE = 100;
const MAX_PRICE = 100_000;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomItem(items) {
  return items[randomInt(0, items.length - 1)];
}

function generateProductName() {
  return `${randomItem(ADJECTIVES)} ${randomItem(NOUNS)}`;
}

function generateTimestamps(nowMs) {
  const earliestCreatedAtMs = nowMs - TWO_YEARS_MS;
  const createdAtMs =
    earliestCreatedAtMs +
    Math.floor(Math.random() * (nowMs - earliestCreatedAtMs + 1));
  const updatedAtMs =
    createdAtMs + Math.floor(Math.random() * (nowMs - createdAtMs + 1));

  return {
    createdAt: new Date(createdAtMs),
    updatedAt: new Date(updatedAtMs),
  };
}

function generateBatch(batchSize, nowMs) {
  const batch = new Array(batchSize);

  for (let index = 0; index < batchSize; index += 1) {
    const { createdAt, updatedAt } = generateTimestamps(nowMs);

    batch[index] = {
      id: randomUUID(),
      name: generateProductName(),
      category: randomItem(CATEGORIES),
      price: randomInt(MIN_PRICE, MAX_PRICE),
      createdAt,
      updatedAt,
    };
  }

  return batch;
}

async function seedProducts() {
  const nowMs = Date.now();
  let inserted = 0;

  console.log(`Seeding ${TOTAL_PRODUCTS.toLocaleString()} products...`);

  while (inserted < TOTAL_PRODUCTS) {
    const remaining = TOTAL_PRODUCTS - inserted;
    const currentBatchSize = Math.min(BATCH_SIZE, remaining);
    const batch = generateBatch(currentBatchSize, nowMs);

    await prisma.product.createMany({ data: batch });

    inserted += currentBatchSize;
    console.log(`Inserted ${inserted.toLocaleString()}/${TOTAL_PRODUCTS.toLocaleString()}`);
  }

  console.log("Seed completed successfully.");
}

async function main() {
  await seedProducts();
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

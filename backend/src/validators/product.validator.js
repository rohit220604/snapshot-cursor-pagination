const { z } = require("zod");
const { validate: isValidUuid } = require("uuid");

const FORBIDDEN_FIELDS = ["id", "createdAt", "updatedAt"];
const ALLOWED_UPDATE_FIELDS = ["name", "category", "price"];

const createProductSchema = z.object({
  name: z
    .string({ error: "name is required" })
    .trim()
    .min(1, "name is required"),
  category: z
    .string({ error: "category is required" })
    .trim()
    .min(1, "category is required"),
  price: z
    .number({ error: "price is required" })
    .positive("price must be a positive number"),
});

const updateProductSchema = z.object({
  name: z
    .string({ error: "name must be a string" })
    .trim()
    .min(1, "name cannot be empty")
    .optional(),
  category: z
    .string({ error: "category must be a string" })
    .trim()
    .min(1, "category must be valid")
    .optional(),
  price: z
    .number({ error: "price must be a number" })
    .positive("price must be a positive number")
    .optional(),
});

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

function parseIsoDateTime(value, fieldName) {
  if (typeof value !== "string" || value.trim() === "") {
    return { success: false, message: `${fieldName} must be a valid ISO timestamp` };
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return { success: false, message: `${fieldName} must be a valid ISO timestamp` };
  }

  return { success: true, data: date };
}

function validateListProductsQuery(query) {
  const limitRaw = query.limit ?? String(DEFAULT_LIMIT);
  const limit = Number(limitRaw);

  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    return {
      success: false,
      message: `limit must be an integer between 1 and ${MAX_LIMIT}`,
    };
  }

  let category;

  if (query.category !== undefined) {
    if (typeof query.category !== "string" || query.category.trim() === "") {
      return { success: false, message: "category must be a non-empty string" };
    }

    category = query.category.trim();
  }

  const hasCursorUpdatedAt = query.cursorUpdatedAt !== undefined;
  const hasCursorId = query.cursorId !== undefined;
  const hasSnapshotTime = query.snapshotTime !== undefined;
  const cursorParamCount = [
    hasCursorUpdatedAt,
    hasCursorId,
    hasSnapshotTime,
  ].filter(Boolean).length;

  if (cursorParamCount > 0 && cursorParamCount < 3) {
    return {
      success: false,
      message:
        "cursorUpdatedAt, cursorId, and snapshotTime must be provided together",
    };
  }

  const isPaginatedRequest = cursorParamCount === 3;
  let snapshotTime;
  let cursorUpdatedAt;
  let cursorId;

  if (isPaginatedRequest) {
    const snapshotTimeResult = parseIsoDateTime(
      query.snapshotTime,
      "snapshotTime",
    );
    if (!snapshotTimeResult.success) {
      return snapshotTimeResult;
    }

    const cursorUpdatedAtResult = parseIsoDateTime(
      query.cursorUpdatedAt,
      "cursorUpdatedAt",
    );
    if (!cursorUpdatedAtResult.success) {
      return cursorUpdatedAtResult;
    }

    if (typeof query.cursorId !== "string" || !isValidUuid(query.cursorId)) {
      return { success: false, message: "cursorId must be a valid UUID" };
    }

    snapshotTime = snapshotTimeResult.data;
    cursorUpdatedAt = cursorUpdatedAtResult.data;
    cursorId = query.cursorId;
  } else {
    snapshotTime = new Date();
  }

  return {
    success: true,
    data: {
      limit,
      category,
      snapshotTime,
      cursorUpdatedAt,
      cursorId,
      isPaginatedRequest,
    },
  };
}

function validateCreateProduct(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { success: false, message: "Request body must be a JSON object" };
  }

  for (const field of FORBIDDEN_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      return { success: false, message: `${field} is not allowed` };
    }
  }

  const result = createProductSchema.safeParse(body);

  if (!result.success) {
    const message = result.error.issues[0]?.message ?? "Invalid request body";
    return { success: false, message };
  }

  return { success: true, data: result.data };
}

function validateUpdateProduct(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { success: false, message: "Request body must be a JSON object" };
  }

  for (const field of FORBIDDEN_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      return { success: false, message: `${field} is not allowed` };
    }
  }

  const updatePayload = {};

  for (const field of ALLOWED_UPDATE_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      updatePayload[field] = body[field];
    }
  }

  if (Object.keys(updatePayload).length === 0) {
    return { success: false, message: "Request body cannot be empty" };
  }

  const result = updateProductSchema.safeParse(updatePayload);

  if (!result.success) {
    const message = result.error.issues[0]?.message ?? "Invalid request body";
    return { success: false, message };
  }

  return { success: true, data: result.data };
}

function validateProductId(id) {
  if (typeof id !== "string" || !isValidUuid(id)) {
    return { success: false };
  }

  return { success: true, data: id };
}

module.exports = {
  validateCreateProduct,
  validateUpdateProduct,
  validateProductId,
  validateListProductsQuery,
};

import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { api } from "../shared/routes.ts";
import { toPublicProduct } from "../server/dto.ts";
import { forceClientRole } from "../server/dto.ts";

test("bulk delete contracts match the route request bodies", () => {
  assert.deepEqual(api.products.deleteBulk.input.parse({ barcodes: ["123"] }), {
    barcodes: ["123"],
  });
  assert.deepEqual(api.products.deleteBulkId.input.parse({ ids: [1, 2] }), {
    ids: [1, 2],
  });

  assert.throws(() => api.products.deleteBulk.input.parse(["123"]));
  assert.throws(() => api.products.deleteBulkId.input.parse([1, 2]));
});

test("purchase order input accepts the CRM cost shape", () => {
  const input = api.purchaseOrders.create.input.parse({
    items: [{ productId: "7", quantity: "3", cost: "12.50" }],
  });

  assert.equal(input.supplierName, "Default Supplier");
  assert.deepEqual(input.items[0], {
    productId: 7,
    productName: undefined,
    quantity: 3,
    unitCost: 12.5,
  });
});

test("PGlite provides a disposable database for contract tests", async () => {
  const db = new PGlite();
  await db.exec("create table smoke(id integer primary key); insert into smoke values (1);");
  const result = await db.query<{ id: number }>("select id from smoke");
  assert.deepEqual(result.rows, [{ id: 1 }]);
  await db.close();
});

test("public and client product DTOs omit purchase cost", () => {
  const product = {
    id: 1,
    name: "Phone",
    brand: "Brand",
    description: "Description",
    price: "100",
    cost: "70",
    category: "Phones",
    stock: 3,
    imageUrl: null,
    createdAt: new Date(),
    barcode: "123",
  };

  assert.equal("cost" in toPublicProduct(product, undefined), false);
  assert.equal("cost" in toPublicProduct(product, "client"), false);
  assert.equal(toPublicProduct(product, "admin").cost, "70");
  assert.equal(toPublicProduct(product, "stock_manager").cost, "70");
});

test("registration always forces the client role", () => {
  assert.equal(forceClientRole({ role: "admin" }).role, "client");
  assert.equal(forceClientRole({ role: "customer_care" }).role, "client");
  assert.equal(forceClientRole({}).role, "client");
});
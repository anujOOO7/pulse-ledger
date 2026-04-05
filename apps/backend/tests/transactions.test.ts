import { describe, expect, it } from "@jest/globals";
import request from "supertest";
import { createApp } from "../src/app.js";

describe("transactions API", () => {
  it("returns a summary payload", async () => {
    const response = await request(createApp()).get("/transactions/summary");

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(
      expect.objectContaining({
        totalBalance: expect.any(Number),
        monthlySpending: expect.any(Number),
        categoryBreakdown: expect.any(Array),
        monthlyTrend: expect.any(Array),
        insight: expect.any(String)
      })
    );
  });

  it("rejects invalid transactions", async () => {
    const response = await request(createApp()).post("/transactions").send({
      amount: 0,
      type: "expense",
      category: "",
      date: ""
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid transaction payload.");
  });
});


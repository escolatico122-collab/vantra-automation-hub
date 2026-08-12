import test from "node:test";
import assert from "node:assert";
import { validateRecipe } from "../scripts/validate-recipes.mjs";

const baseRecipe = {
  id: "test-recipe",
  name: "Test Recipe",
  platform: "n8n",
  category: "operations",
  difficulty: "beginner",
  description: "This is a valid recipe used for testing duplicate IDs.",
  inputs: ["customer name"],
  steps: [
    {
      order: 1,
      action: "Start",
      description: "Start the automation process.",
    },
    {
      order: 2,
      action: "Process",
      description: "Process the incoming customer data.",
    },
    {
      order: 3,
      action: "Finish",
      description: "Finish the automation successfully.",
    },
  ],
  privacy: {
    storesPersonalData: false,
    notes: "This test recipe does not store personal data.",
  },
  testing: [
    "Verify the automation starts correctly",
    "Verify the output is generated correctly",
  ],
};

test("accepts a recipe with a unique ID", () => {
  const knownIds = new Set();

  assert.doesNotThrow(() => {
    validateRecipe(baseRecipe, "unique.json", knownIds);
  });
});

test("rejects duplicate recipe IDs", () => {
  const knownIds = new Set([baseRecipe.id]);

  assert.throws(
    () => {
      validateRecipe(baseRecipe, "duplicate.json", knownIds);
    },
    /duplicate recipe id/
  );
});
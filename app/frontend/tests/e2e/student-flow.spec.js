import { expect, test } from "@playwright/test";

const filename = "LFM3-1.7B-Q4_K_M.gguf";

test.beforeEach(async ({ page }) => {
  // Keep the browser suite independent of installed models, user data and network services.
  await page.route(/\/(?:api|sdapi)\//, (route) => route.fulfill({ json: {} }));
});

test("the browser tab identifies the app as School AI Studio", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("School AI Studio");
});

test("the text catalog starts with two models and expands on demand", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Models", exact: true }).click();
  await expect(page).toHaveURL(/#\/models$/);

  const starterModels = page.getByRole("region", { name: "Modelli per iniziare" });
  await expect(starterModels.getByText("LFM3-1.7B · Q4_K_M", { exact: true })).toBeVisible();
  await expect(starterModels.getByText("MiniCPM5-2B · Q4_K_M", { exact: true })).toBeVisible();

  const alternatives = page.getByRole("region", { name: "Altri modelli" });
  await expect(alternatives).toHaveCount(0);
  await page.getByText("Che cosa significa Q4_K_M?", { exact: true }).click();
  await expect(page.getByText(/La quantizzazione rappresenta/)).toBeVisible();
  await page.getByRole("button", { name: "Mostra altri modelli", exact: true }).click();
  await expect(alternatives.getByText("K2 Horizon 3.7B · Q4_K_M", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Mostra solo i modelli iniziali", exact: true }).click();
  await expect(alternatives).toHaveCount(0);
});

test("a new profile loads a CPU model and displays its chat response", async ({ page }) => {
  let ready = false;
  const settings = { model: filename, contextSize: 2048 };
  await page.route("**/api/llm/models", (route) =>
    route.fulfill({ json: { models: [{ filename }] } }));
  await page.route("**/api/llm/status", (route) =>
    route.fulfill({ json: { ready, running: ready, backendInstalled: true, settings: ready ? settings : {} } }));
  await page.route("**/api/llm/start", (route) => {
    ready = true;
    return route.fulfill({ json: { settings } });
  });
  await page.route("**/api/llm/chat", (route) => route.fulfill({
    contentType: "text/event-stream",
    body: [
      { choices: [{ delta: { content: "Ciao dal modello locale." } }] },
      {
        choices: [{ finish_reason: "stop" }],
        usage: { prompt_tokens: 8, completion_tokens: 6, total_tokens: 14 },
        timings: { predicted_n: 6, prompt_ms: 20, predicted_ms: 480, predicted_per_second: 12.5 },
      },
    ].map((event) => `data: ${JSON.stringify(event)}\n\n`).join("") + "data: [DONE]\n\n",
  }));
  await page.route("**/api/llm/save-conversation", (route) =>
    route.fulfill({ json: route.request().postDataJSON() }));

  await page.goto("/");
  const chat = page.getByRole("region", { name: "Chat", exact: true });
  await expect(chat.getByRole("button", { name: "Send message" })).toBeDisabled();
  await chat.getByRole("button", { name: "Select model", exact: true }).click();
  const startRequest = page.waitForRequest("**/api/llm/start");
  await chat.getByRole("menuitem", { name: /LFM3-1\.7B/ }).click();
  expect((await startRequest).postDataJSON()).toMatchObject({
    model: filename,
    preferredBackend: "cpu",
    contextSize: 2048,
    gpuLayers: 0,
  });

  const prompt = "Rispondi con un saluto.";
  await chat.getByPlaceholder("Ask anything").fill(prompt);
  const chatRequest = page.waitForRequest("**/api/llm/chat");
  await chat.getByRole("button", { name: "Send message" }).click();
  expect((await chatRequest).postDataJSON()).toMatchObject({
    messages: expect.arrayContaining([expect.objectContaining({ role: "user", content: prompt })]),
    max_tokens: 512,
    useWeb: false,
  });
  await expect(chat.getByText("Ciao dal modello locale.", { exact: true })).toBeVisible();
  await expect(chat.getByText("6 tokens · 500 ms", { exact: true })).toBeVisible();
});

const test = require("node:test");
const assert = require("node:assert/strict");

// API configuration
const BASE_URL = (process.env.TEST_BASE_URL || "http://localhost:5000").replace(
  /\/$/,
  "",
);

const TEST_TOKEN = process.env.TEST_TOKEN;

// Reusable HTTP request helper

const apiRequest = async (path, token = null) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: "GET",
      headers,
      signal: AbortSignal.timeout(5000),
    });
  } catch (error) {
    throw new Error(`Cannot connect to ${BASE_URL}. ${error.message}`);
  }

  // Read response safely, even if body is empty
  const rawBody = await response.text();

  let body = null;

  if (rawBody.trim()) {
    try {
      body = JSON.parse(rawBody);
    } catch (error) {
      throw new Error(
        `Invalid JSON response from ${path}. ` +
          `HTTP status: ${response.status}. ` +
          `Response: ${rawBody.slice(0, 200)}`,
      );
    }
  }

  // Debug API status without exposing JWT
  console.log(
    `[API] ${path} -> ${response.status}`,
    body ?? "(empty response)",
  );

  return {
    status: response.status,
    body,
  };
};

// Test 1: Protected endpoint without token
test("GET /my-teams rejects missing token", async () => {
  const response = await apiRequest("/api/teams/my-teams");

  assert.equal(response.status, 401);

  if(response.body !== null) {
    assert.equal(response.body.success, false);
  }
  
});

// Test 2: Invalid JWT
test("GET /my-teams rejects invalid JWT", async () => {
  const response = await apiRequest("/api/teams/my-teams", "invalid.jwt.token");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

// Test 3: Stats endpoint requires authentication
test("GET /my-join-requests/stats requires JWT", async () => {
  const response = await apiRequest("/api/teams/my-join-requests/stats");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

// Skip authenticated tests when no test token is set
const authRequired = {
  skip: !TEST_TOKEN ? "Set TEST_TOKEN to run authenticated tests" : false,
};

// Test 4: Authenticated user can access own teams
test("GET /my-teams works with valid JWT", authRequired, async () => {
  const response = await apiRequest("/api/teams/my-teams", TEST_TOKEN);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
});

// Test 5: Authenticated user can fetch request stats
test("GET /my-join-requests/stats works with JWT", authRequired, async () => {
  const response = await apiRequest(
    "/api/teams/my-join-requests/stats",
    TEST_TOKEN,
  );

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
});

// Test 6: Invalid Team ID returns validation error
test("GET /teams/:teamId rejects invalid ObjectId", authRequired, async () => {
  const response = await apiRequest("/api/teams/invalid-team-id", TEST_TOKEN);

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

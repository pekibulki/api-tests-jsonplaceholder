const test = require("node:test");
const assert = require("node:assert/strict");

const BASE_URL = process.env.BASE_URL ?? "https://jsonplaceholder.typicode.com";
const newPost = {
  title: "foo",
  body: "bar",
  userId: 1,
};

test("GET /posts/1 returns the post", async () => {
  const res = await fetch(`${BASE_URL}/posts/1`);
  assert.equal(res.status, 200);

  const post = await res.json();
  assert.equal(post.id, 1);
});

test("GET /posts/9999 returns 404", async () => {
  const res = await fetch(`${BASE_URL}/posts/9999`);
  assert.equal(res.status, 404);
});

test("POST /posts creates a post", async () => {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    body: JSON.stringify(newPost),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });
  assert.equal(res.status, 201);
  const created = await res.json();
  const { id, ...rest } = created;
  assert.equal(typeof id, "number");
  assert.deepEqual(rest, newPost);
});

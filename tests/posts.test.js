const assert = require("node:assert/strict");
const { describe, test } = require("node:test");

const BASE_URL = process.env.BASE_URL ?? "https://jsonplaceholder.typicode.com";
const newPost = {
  title: "foo",
  body: "bar",
  userId: 1,
};
const headerContentType = {
  "Content-type": "application/json; charset=UTF-8",
};
const updatedPost = {
  id: 1,
  title: "updated title",
  body: "updated body",
  userId: 1,
};
const patch = { title: "patched title" };

describe("Reading posts", () => {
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

  test("GET /posts?userId=1 returns posts of user 1", async () => {
    const res = await fetch(`${BASE_URL}/posts?userId=1`);
    assert.equal(res.status, 200);
    const posts = await res.json();
    assert.ok(Array.isArray(posts));
    assert.ok(posts.length > 0);
    for (const post of posts) {
      assert.equal(post.userId, 1);
    }
  });

  test("GET /posts/1/comments returns comments of post 1", async () => {
    const res = await fetch(`${BASE_URL}/posts/1/comments`);
    assert.equal(res.status, 200);
    const comments = await res.json();
    assert.ok(Array.isArray(comments));
    assert.ok(comments.length > 0);
    for (const comment of comments) {
      assert.equal(comment.postId, 1);
      assert.match(comment.email, /@/);
    }
  });
});

describe("Changing posts", () => {
  test("POST /posts creates a post", async () => {
    const res = await fetch(`${BASE_URL}/posts`, {
      method: "POST",
      body: JSON.stringify(newPost),
      headers: headerContentType,
    });
    assert.equal(res.status, 201);
    const created = await res.json();
    const { id, ...rest } = created;
    assert.equal(typeof id, "number");
    assert.deepEqual(rest, newPost);
  });

  test("PUT /posts/1 replaces a post", async () => {
    const res = await fetch(`${BASE_URL}/posts/1`, {
      method: "PUT",
      body: JSON.stringify(updatedPost),
      headers: headerContentType,
    });
    assert.equal(res.status, 200);
    const replaced = await res.json();
    assert.deepEqual(replaced, updatedPost);
  });

  test("PATCH /posts/1 updates a post", async () => {
    const origRes = await fetch(`${BASE_URL}/posts/1`);
    assert.equal(origRes.status, 200);
    const original = await origRes.json();

    const res = await fetch(`${BASE_URL}/posts/1`, {
      method: "PATCH",
      body: JSON.stringify(patch),
      headers: headerContentType,
    });
    assert.equal(res.status, 200);
    const updated = await res.json();
    const expected = { ...original, ...patch };
    assert.deepEqual(updated, expected);
  });

  test("DELETE /posts/1 deletes a post", async () => {
    const res = await fetch(`${BASE_URL}/posts/1`, {
      method: "DELETE",
    });
    assert.equal(res.status, 200);
  });
});

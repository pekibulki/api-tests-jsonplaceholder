# JSONPlaceholder API Tests

This repository contains API tests for JSONPlaceholder, written using the built-in Node.js test runner as a part of my studies.

## What is tested

### Reading posts
- GET /posts/1 returns the post 
- GET /posts/9999 returns 404 
- GET /posts?userId=1 returns posts of user 1 
- GET /posts/1/comments returns comments of post 1 

### Changing posts
- POST /posts creates a post 
- PUT /posts/1 replaces a post 
- PATCH /posts/1 updates a post 
- DELETE /posts/1 deletes a post

## How to run

```bash
npm install
npm test
```

## How to run on a different address

```bash
BASE_URL=https://... npm test
```
(Default address: "https://jsonplaceholder.typicode.com")

## Requirements

Node.js 18+ (built-in fetch)

## Tools

Node.js test runner, node:assert, ESLint
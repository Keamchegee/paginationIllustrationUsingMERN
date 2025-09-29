pagination is one of those must-know MERN features since every app needs to handle large datasets without freezing.
Let’s break it into two parts:

🔹 1. Client-Side Pagination

All data is fetched from the server at once.

Pagination is done in the frontend (React).

Best for small datasets (e.g., 100–500 rows).

Bad for huge datasets (because memory + network cost).

🔹 2. Server-Side Pagination

Data is fetched page by page from the backend.

Only the current page’s data is sent.

Best for large datasets (thousands/millions of rows).

Saves bandwidth & memory.

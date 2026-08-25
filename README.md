# React Pagination & Infinite Scroll

A React.js project demonstrating **Pagination** and **Infinite Scroll** using **TanStack Query** for efficient API data fetching and caching.

The project focuses on preventing unnecessary API calls when users navigate between pages or revisit already-loaded data.

## 🚀 Live Demo - https://wasim2934.github.io/pagination-and-Infinite-scroll/

## 📸 Screenshots

### Pagination

![Pagination Screenshot](./src/screenshot/ss1.png)
![Pagination Screenshot](./src/screenshot/ss2.png)

### Infinite Scroll

![Infinite Scroll Screenshot](./src/screenshot/ss3.png)

## ✨ Features

* Pagination using API `limit` and `skip`
* Infinite scrolling with incremental data loading
* TanStack Query for API state management
* Automatic caching of previously fetched data
* Prevents unnecessary API calls when cached data is available
* Loading and error states
* Responsive UI
* Tailwind CSS styling
* Clean and reusable React components

## 🛠️ Tech Stack

* **React.js**
* **Tailwind CSS**
* **TanStack Query**
* **JavaScript**
* **REST API**

## 📖 What I Learned

### 1. Pagination

Pagination loads a limited number of products at a time instead of requesting the entire dataset.

For example:

```text
Page 1 → skip=0,  limit=10
Page 2 → skip=10, limit=10
Page 3 → skip=20, limit=10
```

The API only returns the required portion of the data.

### 2. Infinite Scroll

Instead of displaying page numbers, more data is automatically requested when the user reaches the bottom of the page.

```text
Initial Request
     ↓
Products 1–10
     ↓
User reaches bottom
     ↓
Products 11–20
     ↓
User reaches bottom
     ↓
Products 21–30
```

### 3. TanStack Query Caching

TanStack Query caches previously fetched API data.

For example:

```text
Page 1 → API Call → Cache Page 1
Page 2 → API Call → Cache Page 2
Page 3 → API Call → Cache Page 3

Back to Page 1
     ↓
Cached Page 1
     ↓
No unnecessary API request
```

This makes navigation faster and reduces unnecessary network requests.

## 🧠 Pagination vs Infinite Scroll

| Pagination                             | Infinite Scroll                            |
| -------------------------------------- | ------------------------------------------ |
| Uses page numbers                      | Automatically loads more data              |
| User controls navigation               | Data loads as user scrolls                 |
| Easier to navigate to a specific page  | Better for continuous browsing             |
| Good for dashboards and tables         | Good for feeds and product listings        |
| Usually uses `page`, `limit` or `skip` | Usually uses `pageParam`, cursor or `skip` |

## 📦 Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 🔑 TanStack Query Concept

The important idea in this project is that **fetching data and storing server state are handled by TanStack Query instead of manually managing everything with `useState` and `useEffect`.**

For pagination, each page can have its own cached query:

```js
useQuery({
  queryKey: ["products", page],
  queryFn: () => fetchProducts(page),
});
```

The `page` becomes part of the query key, allowing TanStack Query to distinguish between:

```text
["products", 1]
["products", 2]
["products", 3]
```

For infinite scrolling, TanStack Query provides `useInfiniteQuery`, which is designed specifically for fetching multiple pages of data progressively.



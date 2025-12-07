# Overview

A Retail Sales Management System that allows users to search, filter, sort, and paginate structured sales transactions from the TruEstate assignment dataset.

## Tech Stack
- Backend: Node.js, Express
- Frontend: React, Vite
- Data: CSV-based sales dataset

## Search Implementation Summary
Search is implemented on the backend over customer name and phone number using a case-insensitive substring match. The frontend sends a `search` query parameter, which is applied before filters, sorting, and pagination.

## Filter Implementation Summary
Filters are implemented as a single reusable function that supports multi-select and range-based conditions. Filters include customer region, gender, age range, product category, tags, payment method, and date range. All filters can be combined and are applied on the backend based on query parameters.

## Sorting Implementation Summary
Sorting is handled in a dedicated utility that sorts the filtered result by date, quantity, or customer name. The frontend passes a `sort` string (e.g., `date_desc`), and sorting always preserves the active search and filter state.

## Pagination Implementation Summary
Pagination is implemented on the backend after search, filters, and sorting. The API returns a fixed page size of 10 items along with total count, current page, and page size. The frontend uses Previous/Next controls while retaining search, filters, and sorting.

## Setup Instructions
1. Clone the repository.
2. Place the provided CSV dataset at `backend/src/data/sales-dataset.csv`.
3. Backend:
	- `cd backend`
	- `npm install`
	- `npm run start` (server runs on `http://localhost:4000`)
4. Frontend:
	- `cd frontend`
	- `npm install`
	- `npm run dev` (app runs on `http://localhost:5173`)

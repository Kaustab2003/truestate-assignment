# Architecture

## Backend Architecture

- **index.js**
	- Entry point. Configures Express, CORS, JSON parsing, and mounts `/api/sales` routes.

- **routes/sales.routes.js**
	- Defines the `GET /api/sales` endpoint and delegates to the controller.

- **controllers/sales.controller.js**
	- Parses query parameters for search, filters, sorting, and pagination.
	- Normalizes them into a single `options` object and calls `sales.service.getSales`.
	- Returns `{ data, total, page, pageSize }` as JSON.

- **services/sales.service.js**
	- Implements the main pipeline:
		1. Load base dataset from `dataLoader`.
		2. Apply search.
		3. Apply filters.
		4. Apply sorting.
		5. Apply pagination.
	- Ensures no duplicate logic by centralizing search/filter/sort in separate utilities.

- **utils/dataLoader.js**
	- Loads the provided CSV dataset from `src/data/sales-dataset.csv`.
	- Normalizes CSV columns into a structured `Sale` object (customer, product, sales, operational fields).
	- Caches the dataset in memory.

- **utils/filters.js**
	- `applySearch`: case-insensitive search across customer name and phone number.
	- `applyFilters`: multi-select and range-based filtering:
		- Customer region
		- Gender
		- Age range
		- Product category
		- Tags
		- Payment method
		- Date range
	- Handles invalid numeric ranges and missing optional fields.

- **utils/sorting.js**
	- `applySorting`: sorts by date, quantity, or customer name using a single function and a `sort` descriptor (e.g., `date_desc`).

- **utils/pagination.js**
	- `applyPagination`: slices the final array into pages of size 10 and returns the page slice plus metadata.

- **models/sale.js**
	- Documents the structure of a `Sale` object for clarity.

## Frontend Architecture

- **main.jsx**
	- React entry point. Renders `<App />` and loads global styles.

- **App.jsx**
	- High-level layout that matches the required structure:
		- Search bar
		- Filter panel
		- Sorting dropdown
		- Transaction table
		- Pagination controls
	- Uses the `useSalesQuery` hook to manage query state and data.

- **hooks/useSalesQuery.jsx**
	- Central state manager for search, filters, sorting, page, and page size.
	- Calls `apiClient.fetchSales` whenever query state changes.
	- Exposes:
		- `data`, `total`, `totalPages`
		- `loading`, `error`
		- Setter functions for search, filters, sort, and page

- **services/apiClient.js**
	- Builds query strings based on current search, filters, sorting, and pagination.
	- Calls the backend `GET /api/sales` endpoint.
	- Encodes multi-select filters using repeated query parameters.

- **components/**
	- `SearchBar.jsx`: search field for customer name and phone number.
	- `FilterPanel.jsx`: multi-select and range-based filters for region, gender, category, tags, payment method, age, and date.
	- `SortDropdown.jsx`: sorting options for date, quantity, and customer name.
	- `TransactionTable.jsx`: displays sales records as a table (transaction list).
	- `PaginationControls.jsx`: previous/next page controls with current page display.

- **styles/global.css**
	- Provides a simple, clear, and minimal layout.
	- Organizes the page into a sidebar filter panel and a main content area, aligning with the Figma structure.

## Data Flow

1. The user interacts with the UI (search text, filter selections, sort dropdown, pagination).
2. `useSalesQuery` updates its local state and triggers a data fetch.
3. `apiClient.fetchSales` sends a GET request to `/api/sales` with the appropriate query parameters.
4. The backend controller parses query parameters into a normalized `options` object.
5. The service layer:
	 - Loads the base dataset from the CSV.
	 - Applies search, filters, sorting, and pagination via dedicated utilities.
6. The backend returns the filtered page of results plus total count and page metadata.
7. The frontend updates the table and pagination controls to reflect the current state.

## Folder Structure

- **root/**
	- `backend/`: API and business logic for search, filters, sorting, and pagination.
	- `frontend/`: React application that consumes the API and renders the UI.
	- `docs/architecture.md`: this architecture document.
	- `README.md`: assignment-specific overview and run instructions.

- **backend/src/**
	- `controllers/`, `services/`, `utils/`, `routes/`, `models/`, `data/`, `index.js`

- **frontend/src/**
	- `components/`, `services/`, `utils/`, `hooks/`, `styles/`, `App.jsx`, `main.jsx`
The backend loads the CSV into memory on startup for quick prototyping. Utilities are separated into `utils/` for filters, sorting and pagination.

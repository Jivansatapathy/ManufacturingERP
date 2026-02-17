# Backend Requirements: Production Management (Product & Batch)

This document outlines the backend requirements for the new "Product" and "Batch" management features within the Admin Production Panel.

## 1. Data Models

### A. Product Model
Stores details about the items manufactured.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | String | Yes | Display name of the product |
| `code` | String | Yes | Unique identifier/SKU (e.g., BEV-001) |
| `description`| String | No | Detailed product description |
| `category` | String | No | e.g., Beverages, Packaging, etc. |
| `unitPrice` | Number | No | Price per unit |
| `unitOfMeasure`| Enum | Yes | `units`, `liters`, `kilograms`, `cases`, `bottles` |
| `status` | Enum | Yes | `Active`, `Inactive` (Default: `Active`) |
| `createdAt` | DateTime | Yes | Auto-generated timestamp |
| `updatedAt` | DateTime | Yes | Auto-generated timestamp |

### B. Production Batch Model
Stores details about specific production runs.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `batchId` | String | Yes | Unique Batch ID (e.g., B-2026-001) |
| `productId` | Reference| Yes | Reference to the Product being produced |
| `line` | Enum | Yes | `Line A`, `Line B`, `Line C`, `Line D` |
| `quantity` | Number | Yes | Target production quantity |
| `plannedStart`| DateTime | Yes | Scheduled start time |
| `plannedEnd` | DateTime | No | Estimated completion time |
| `actualStart` | DateTime | No | When production actually began |
| `actualEnd` | DateTime | No | When production finished |
| `status` | Enum | Yes | `Scheduled`, `Running`, `Completed`, `Paused` |
| `createdAt` | DateTime | Yes | Auto-generated timestamp |

---

## 2. API Endpoints

### Products API
- `GET /api/products` - List all products (with filtering/search)
- `GET /api/products/:id` - Get single product details
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update existing product
- `DELETE /api/products/:id` - Soft delete/Deactivate product

### Production Batches API
- `GET /api/production/batches` - List batches (with date/line filters)
- `POST /api/production/batches` - Create a new production batch
- `PATCH /api/production/batches/:id/status` - Update batch status (e.g., Start/Stop)
- `GET /api/production/summary` - Aggregated stats for dashboard KPI cards

---

## 3. Recommended Tech Stack
Based on current `server.js` (Express/Node):

- **Database**: MongoDB (with Mongoose) or PostgreSQL (with Sequelize/Prisma).
- **Validation**: `joi` or `zod` for request body validation.
- **Authentication**: JWT-based auth (already likely in planning for Admin roles).

## 4. Implementation Steps
1. **Database Connection**: Initialize a connection to the selected database in `server.js`.
2. **Models**: Create `Product` and `Batch` schemas/models.
3. **Controllers**: Implement CRUD logic with error handling.
4. **Routes**: Mount endpoints in `server.js`.
5. **Frontend Integration**: Update `handleSaveProduct` and `handleSaveBatch` in `ProductionPlanning.jsx` to use `fetch` or `axios` calls to these new endpoints.

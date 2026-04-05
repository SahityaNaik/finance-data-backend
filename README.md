# Finance Data Processing and Access Control Backend

A Node.js/Express backend for a financial management system with Role-Based Access Control (RBAC) and high-performance summary analytics.

## Local Setup Process

### 1. Prerequisites
*   Node.js (v18+)
*   MongoDB Atlas connection string

### 2. Installation
```bash
# Install dependencies
npm install

# Setup Environment Variables
# Create a .env file in the root directory and add the following:
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
```

### 3. Data Seeding
This project includes an automated seed script that populates the database with test users and 10+ financial records for demonstration purposes.
```bash
npm run seed
```
**Test Credentials:**
*   **Admin**: `admin@test.com` | `password123`
*   **Analyst**: `analyst@test.com` | `password123`

### 4. Start Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

---

## API Documentation (Postman)

A complete Postman Collection (`Finance_Backend_API.postman_collection.json`) is included in the project root.

### How to use:
1.  Import the JSON file into your Postman application.
2.  Set the `{{host}}` variable to `http://localhost:5000`.
3.  Execute the **Login User** request, then copy the `token` from the response.
4.  Paste the token into the **`token` variable** in the Collection Variables tab. All requests are pre-configured to use this token for authentication.

---

## Assumptions Made

1.  **Admin Global Override**: It is assumed that an Administrator has full management access to all financial records in the system, regardless of who created them.
2.  **Role-Based Behavior**: 
    *   **Viewer**: Permitted to read dashboard data and records.
    *   **Analyst**: Permitted to view data and create new financial entries.
    *   **Admin**: Permitted full CRUD on all records and global user management.
3.  **Active Status**: It is assumed that deactivating a user (`isActive: false`) should immediately revoke their access to all protected endpoints via the authentication middleware.

---

## Technical Decisions & Trade-offs

### 1. MongoDB Aggregation Pipelines
*   **Decision**: Utilized the `.aggregate()` pipeline for all dashboard summaries, category breakdowns, and monthly trends.
*   **Trade-off**: This approach increases query complexity compared to standard JavaScript-level loops. However, it significantly improves performance by offloading computational tasks to the database engine, ensuring the application layer remains efficient as the dataset grows.

### 2. Admin Global Override Logic
*   **Decision**: Implemented a global override that allows the Administrator role to manage (Update/Delete) any financial record in the system, regardless of the original owner.
*   **Trade-off**: This provides the high level of administrative control required for a management dashboard. The trade-off is the centralization of power in the Admin role, assuming absolute trust as no multi-signature or secondary approval workflow was implemented for this version.

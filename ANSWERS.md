# ANSWERS.md

## 1.

The current implementation stores orders in an in-memory array inside `OrdersService`, which is suitable for development and testing but not for production. In a real QDC system with thousands of orders and concurrent users, I would replace the in-memory storage with a relational database such as PostgreSQL and use an ORM like TypeORM or Prisma. This would provide persistence, indexing, transactions, and better scalability.

I would also separate data access logic from business logic by introducing a repository layer. `OrdersService` would focus on business workflows while repositories would handle database operations. This improves maintainability, testability, and performance as the application grows.

## 2.

Returning either an `Order` object or an `{ error: string }` object makes the API response shape inconsistent. The frontend must check for multiple response formats, which can increase complexity and make type handling more difficult.

For a real-world POS API, I would use proper HTTP status codes and NestJS exceptions. For example, if an order is not found, the API should return a `404 Not Found` response using `NotFoundException`. This provides a more predictable API contract and makes error handling easier for clients.

## 3.

If the dashboard grows to support filters, pagination, and multiple API calls, I would move API requests into dedicated service files instead of calling `fetch` directly inside components. This keeps components focused on rendering UI and improves code organization.

I would also use a data-fetching library such as React Query to manage caching, loading states, retries, and background updates. This approach makes the frontend easier to maintain and scale as new features are added.

## 4.

The current `Order` and `Garment` models contain only basic information. Real laundry operations would require additional fields such as customer contact information, payment status, pickup and delivery dates, garment quantity, pricing, special cleaning instructions, and order priority.

Potential edge cases include damaged garments, lost garments, cancelled orders, partial deliveries, and garments requiring different cleaning processes. To support these scenarios, I would expand the domain model and introduce relationships between orders, customers, payments, deliveries, and garment workflows.

## 5.

AI-generated code can introduce logical errors, security issues, duplicated code, inconsistent naming conventions, and missing edge-case handling. It may appear correct while still failing to meet business requirements.

Before shipping features to production, I would perform code reviews, run unit and integration tests, verify API behavior, test edge cases, and use linting and static analysis tools. Human review is essential to ensure correctness, maintainability, and security.

## 6.

To provide near real-time updates, I would introduce WebSockets using NestJS gateways. Whenever a garment status changes, the backend could push updates to connected clients so the dashboard updates immediately without requiring a page refresh.

Another option is polling, where the frontend periodically requests updated data from the server. Polling is simpler to implement but increases network traffic and may introduce delays. WebSockets provide a better real-time experience but require additional infrastructure and connection management.

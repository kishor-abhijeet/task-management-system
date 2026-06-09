# Scalability Notes

## Modular Architecture

The backend is split into routes, controllers, models, middlewares, validators, config, docs, and utilities. This keeps HTTP concerns, business logic, validation, persistence, and cross-cutting behavior isolated so features can grow without turning the server into one large file.

## Stateless JWT Authentication

JWT authentication keeps API requests stateless. Any application instance can verify a request as long as it has the same `JWT_SECRET`, which makes horizontal scaling behind a load balancer straightforward.

## Database Indexing

The `User.email` field is unique and indexed for fast login and duplicate detection. `Task.createdBy` is indexed because task listing filters by the logged-in user. Future production deployments can add compound indexes such as `{ createdBy: 1, status: 1, createdAt: -1 }` for filtered dashboards.

## Future Scaling Possibilities

- Run multiple API instances behind a reverse proxy or cloud load balancer.
- Move secrets into a managed secret store.
- Add refresh tokens and token rotation for stronger session control.
- Add pagination, search, and task filtering to avoid large payloads.
- Add rate limiting for auth routes.
- Add Redis caching for frequently requested metadata.
- Add background workers for notifications and recurring tasks.
- Add centralized logging and metrics with request IDs.

# Quick Start Guide

## Installation

```bash
npm install
```

## Development

Start the development server with hot reload:

```bash
npm run dev
```

The server will be available at:
- **API**: http://localhost:3000/api
- **API Documentation**: http://localhost:3000/api-docs
- **Health Check**: http://localhost:3000/api/health

## Testing Your API

### Using curl

```bash
# Health check
curl http://localhost:3000/api/health

# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "name": "John Doe"}'

# Get all users
curl http://localhost:3000/api/users

# Get user by ID (replace {id} with actual user ID)
curl http://localhost:3000/api/users/{id}
```

### Using the Swagger UI

Open http://localhost:3000/api-docs in your browser to interact with the API using Swagger UI.

## Running Tests

```bash
# Run all tests
npm test

# Run only unit tests
npm run test:unit

# Run only acceptance tests
npm run test:acceptance

# Generate coverage report
npm run test:coverage
```

## Code Quality

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Check formatting
npm run format:check

# Type check
npm run type-check
```

## Building for Production

```bash
# Build the project
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── middleware/          # Express middleware
│   └── error.middleware.ts
├── repositories/        # Data access layer
│   ├── user.repository.interface.ts
│   └── user.repository.ts
├── routes/             # API routes
│   ├── health.routes.ts
│   └── user.routes.ts
├── services/           # Business logic
│   └── user.service.ts
├── types/              # TypeScript interfaces
│   └── index.ts
├── validators/         # Request validation
│   └── user.validator.ts
├── app.ts             # Express app setup
└── index.ts           # Entry point

test/
├── unit/              # Unit tests
│   ├── middleware/
│   ├── repositories/
│   ├── services/
│   └── validators/
└── acceptance/        # E2E tests
    └── api.test.ts
```

## Key Features

✅ **TypeScript** with strict mode enabled
✅ **Express.js** REST API server
✅ **OpenAPI 3.0** specification with Swagger UI
✅ **Vitest** for testing with 87%+ coverage
✅ **ESLint** for code quality
✅ **Prettier** for code formatting
✅ **Zod** for runtime validation
✅ **Dependency Injection** pattern for testability
✅ **Low Cyclomatic Complexity** (max 3 per function)

## Next Steps

1. Review the OpenAPI specification in `openapi.yaml`
2. Add your own API endpoints by:
   - Adding types to `src/types/index.ts`
   - Creating validators in `src/validators/` (if needed)
   - Creating repositories in `src/repositories/` (if needed)
   - Creating services in `src/services/` (if needed)
   - Creating routes in `src/routes/`
   - Registering routes in `src/app.ts`
3. Write tests for your endpoints in `test/unit/` and `test/acceptance/`
4. Update the OpenAPI specification to document your new endpoints


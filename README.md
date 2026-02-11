# Auto Analyst

![CI](https://github.com/YOUR_USERNAME/auto-analyst/workflows/CI/badge.svg)

A TypeScript REST API project built with Express.js and OpenAPI specification.

## Features

- ✅ **Express.js** - Fast, unopinionated web framework
- ✅ **TypeScript** - Type-safe development with strict mode enabled
- ✅ **OpenAPI 3.0** - API specification with Swagger UI documentation
- ✅ **Vitest** - Fast unit testing framework with coverage reporting
- ✅ **ESLint** - Code linting with TypeScript support
- ✅ **Prettier** - Code formatting
- ✅ **Zod** - Schema validation
- ✅ **Dependency Injection** - Testable architecture
- ✅ **Low Cyclomatic Complexity** - Maintainable code (max complexity: 3)
- ✅ **GitHub Actions CI** - Automated testing and linting on push/PR

## Project Structure

```
auto-analyst/
├── src/
│   ├── middleware/       # Express middleware (error handling, etc.)
│   ├── repositories/     # Data access layer with interfaces
│   ├── routes/           # API route definitions
│   ├── services/         # Business logic layer
│   ├── types/            # TypeScript type definitions
│   ├── validators/       # Request validation schemas
│   ├── app.ts            # Express app configuration
│   └── index.ts          # Application entry point
├── test/
│   ├── unit/             # Unit tests (80%+ coverage required)
│   └── acceptance/       # End-to-end API tests
├── openapi.yaml          # OpenAPI 3.0 specification
├── tsconfig.json         # TypeScript configuration
├── vitest.config.ts      # Vitest test configuration
├── .eslintrc.json        # ESLint configuration
└── .prettierrc.json      # Prettier configuration
```

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server with hot reload:

```bash
npm run dev
```

The server will start at `http://localhost:3000`

### Available Endpoints

- **API Documentation**: http://localhost:3000/api-docs
- **Health Check**: http://localhost:3000/api/health
- **Users API**: http://localhost:3000/api/users

### Build

Build the project for production:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Testing

### Run All Tests

```bash
npm test
```

### Run Unit Tests Only

```bash
npm run test:unit
```

### Run Acceptance Tests Only

```bash
npm run test:acceptance
```

### Generate Coverage Report

```bash
npm run test:coverage
```

Coverage thresholds are set to 80% for branches, functions, lines, and statements.

## Code Quality

### Linting

Check for linting errors:

```bash
npm run lint
```

Fix linting errors automatically:

```bash
npm run lint:fix
```

### Formatting

Format code with Prettier:

```bash
npm run format
```

Check formatting:

```bash
npm run format:check
```

### Type Checking

Run TypeScript type checking:

```bash
npm run type-check
```

## Coding Standards

This project follows strict coding standards:

- **Modularity**: Small, focused modules with single responsibility
- **Dependency Inversion**: Depend on abstractions (interfaces), not implementations
- **Low Complexity**: Maximum cyclomatic complexity of 3 per function
- **Test Coverage**: Minimum 80% branch coverage required
- **Documentation**: JSDoc comments for all public APIs
- **Expressive Code**: Descriptive names for all functions, variables, and classes

## API Documentation

The OpenAPI specification is located in `openapi.yaml`. The interactive API documentation is available at `/api-docs` when the server is running.

### Example API Calls

#### Create a User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "name": "John Doe"}'
```

#### Get All Users

```bash
curl http://localhost:3000/api/users
```

#### Get User by ID

```bash
curl http://localhost:3000/api/users/{userId}
```

## Architecture

The project follows a layered architecture with modular design:

1. **Routes Layer**: Handles HTTP requests and responses
2. **Middleware Layer**: Cross-cutting concerns (error handling, validation)
3. **Types Layer**: TypeScript interfaces for type safety

The architecture is designed to be easily extended with additional layers:
- **Service Layer**: For business logic
- **Repository Layer**: For data access
- **Validator Layer**: For request validation

All dependencies should be injected through interfaces, making the code highly testable and maintainable.

## Contributing

1. Follow the existing code style
2. Write tests for all new features
3. Ensure all tests pass: `npm test`
4. Ensure linting passes: `npm run lint`
5. Ensure formatting is correct: `npm run format:check`
6. Keep cyclomatic complexity ≤ 3

## License

ISC


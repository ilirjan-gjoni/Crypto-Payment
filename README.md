# Deno-Hono API

A modern API built with [Deno](https://deno.com/) and [Hono](https://hono.dev/) for managing users, products, orders, and payments with cryptocurrency support.

## Features

- **User Authentication**: Secure user registration and authentication with bcrypt
- **Product Management**: Create and manage digital products with delivery URLs
- **Order Management**: Handle customer orders with multiple payment currencies (TRX, USDT, BTC)
- **Payment Processing**: Integrate with payment providers for cryptocurrency transactions
- **Webhooks**: Receive and process webhook events from payment services
- **Workflow Automation**: Queue and process background jobs with Upstash QStash
- **Email Notifications**: Send delivery emails via Resend
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Validation**: Input validation using Zod schemas

## Tech Stack

- **Runtime**: [Deno](https://deno.com/)
- **Web Framework**: [Hono](https://hono.dev/)
- **Database**: PostgreSQL with [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication**: bcrypt
- **Validation**: [Zod](https://zod.dev/)
- **Payment**: Cryptocurrency payments (TRX, USDT, BTC)
- **Background Jobs**: [Upstash QStash](https://upstash.com/docs/qstash/overview) & [Upstash Workflow](https://upstash.com/docs/workflow/getting-started)
- **Email**: [Resend](https://resend.com/)

## Project Structure

```
.
├── main.ts                 # Application entry point
├── deno.json              # Deno configuration and dependencies
├── drizzle.config.ts      # Drizzle ORM configuration
├── db/
│   ├── index.ts           # Database connection
│   └── schema.ts          # Database schema definitions
├── drizzle/               # Database migrations
├── routes/
│   ├── auth.ts            # Authentication endpoints
│   ├── products.ts        # Product management endpoints
│   ├── orders.ts          # Order management endpoints
│   ├── payments.ts        # Payment processing endpoints
│   ├── webhook.ts         # Webhook handlers
│   └── workflow.ts        # Workflow endpoints
├── jobs/
│   ├── sendDeliveryEmail.ts  # Email delivery job
│   └── updateTables.ts       # Database update job
└── validators/
    ├── auth.ts            # Authentication validation schemas
    └── orders.ts          # Order validation schemas
```

## Prerequisites

- [Deno](https://deno.com/) (latest version)
- PostgreSQL database (or [Neon](https://neon.tech/) for serverless)
- Environment variables configured (see Configuration section)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Deno-Hono
```

2. Install dependencies:
```bash
deno cache main.ts
```

3. Set up your `.env` file with required variables (see Configuration section)

## Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

# Email Service (Resend)
RESEND_API_KEY=your_resend_api_key

# Payment/Workflow Services (Upstash)
QSTASH_TOKEN=your_qstash_token
UPSTASH_WORKFLOW_URL=your_workflow_url

# Application
PORT=3000
```

## Database Setup

### Generate Migration
```bash
deno task db:generate
```

### Run Migrations
```bash
deno task db:migrate
```

## Running the Application

Start the development server:
```bash
deno task start
```

The API will be available at `http://localhost:8000`

## API Endpoints

### Authentication (`/auth`)
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Products
- `GET /products` - List all products
- `POST /products` - Create a new product
- `GET /products/:id` - Get product details

### Orders
- `GET /orders` - List user orders
- `POST /orders` - Create a new order
- `GET /orders/:id` - Get order details

### Payments
- `POST /payments/process` - Process a payment
- `GET /payments/:orderId` - Get payment status

### Webhooks
- `POST /webhook` - Handle incoming webhooks

### Workflows
- `POST /workflow/queue` - Queue a workflow job

## Environment & Deployment

This project is configured for deployment to [Deno Deploy](https://deno.deploy/).

### Deployment Configuration
```json
{
  "org": "ilirjan-gjoni",
  "app": "hono-api"
}
```

## Available Scripts

- `deno task start` - Start the application
- `deno task db:generate` - Generate database migrations
- `deno task db:migrate` - Run pending migrations

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

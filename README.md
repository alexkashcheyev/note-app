# Note App

A full-stack note-taking application with a React frontend and Laravel backend.

## Prerequisites

- Docker and Docker Compose
- Node.js 18+ and Yarn (for local development)
- PHP 8.2+ and Composer (for local development)

## Quick Start (Docker)

1. Clone the repository and navigate to the project directory
2. Start the application:
   ```bash
   docker compose up
   ```
3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000

## Local Development

### Backend (Laravel)

1. Navigate to the server directory:
   ```bash
   cd note-server
   ```

2. Install dependencies:
   ```bash
   composer install
   ```

3. Set up environment:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. Run migrations:
   ```bash
   php artisan migrate
   ```

5. Start development server:
   ```bash
   composer run dev
   ```

### Frontend (React)

1. Navigate to the client directory:
   ```bash
   cd note-client
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Start development server:
   ```bash
   yarn dev
   ```

## Testing

### Backend Tests
```bash
cd note-server
composer test
```

### Frontend Tests
```bash
cd note-client
yarn test
```

### Docker Tests
```bash
docker compose run php-test
```

## Project Structure

- `note-client/` - React frontend with TypeScript and Vite
- `note-server/` - Laravel backend API
- `compose.yaml` - Docker Compose configuration
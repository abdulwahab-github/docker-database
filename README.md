# Appareals Backend

This is the backend service for the Appareals application, built with Node.js, Express, and MongoDB.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes with Node.js)
- MongoDB (local or cloud instance)
- Docker (optional, for containerized deployment)

## Local Development

### 1. Clone the repository

```bash
git clone https://github.com/Azharbhuj123/appareals-backend.git
cd appareals-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
# Add other environment variables as needed
```

### 4. Start the development server

```bash
npm run dev
```

The server will start with nodemon, which automatically restarts the server when you make changes to the code.

## Running with Docker

### Prerequisites
- Docker installed on your machine
- Docker Compose (optional, if using docker-compose)

### 1. Build the Docker image

```bash
docker build -t appareals-backend .
```

### 2. Run the container

```bash
docker run -p 3000:3000 --env-file .env appareals-backend
```

### Using Docker Compose (recommended)

1. Create a `docker-compose.yml` file in the root directory if it doesn't exist.
2. Run the following command:

```bash
docker-compose up --build
```

## Environment Variables

Make sure to set the following environment variables in your `.env` file:

- `PORT`: Port on which the server will run (default: 3000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token generation
- Add other necessary environment variables specific to your application



## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

 

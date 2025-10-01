Companies API

Prerequisites
- Node.js 18+
- MongoDB running locally or a cloud URI

Environment
- Copy `.env.example` to `.env` and set values

Scripts
- `npm run dev` – start with nodemon
- `npm start` – start server
- `npm run seed` – seed sample data

Endpoints
- GET `/health`
- GET `/api/companies` – query params: `q`, `name`, `industry`, `location`, `sizeMin`, `sizeMax`, `foundedMin`, `foundedMax`, `isActive`, `page`, `limit`, `sort`
- GET `/api/companies/:id`
- POST `/api/companies`
- PUT `/api/companies/:id`
- DELETE `/api/companies/:id`

Example
`GET /api/companies?industry=tech&location=usa&page=1&limit=10&sort=-size`



# company

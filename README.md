# Farm Backend API

A comprehensive backend API for farm management system with email notifications.

## Features

- **Email Templates**: Thank you emails and admin notifications
- **Database Integration**: MongoDB with dynamic data fetching
- **Multiple Admin Notifications**: Send notifications to multiple admin emails
- **Contact Form Handling**: Process contact form submissions
- **Auto-Deployment**: GitHub Actions for continuous deployment

## API Endpoints

### Email Templates
- `POST /api/thankYouTemplate` - Send thank you email to customer and admin notifications

### Pages
- `GET /api/getPageDetails` - Get page data from database

## Installation

1. Clone the repository:
```bash
git clone https://github.com/NishanthKanii/FarmBackEnd.git
cd FarmBackEnd
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Create config.env file with your settings
PORT=3000
NODE_ENV=development
DB_URL=your_mongodb_connection_string
```

4. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment | development |
| `DB_URL` | MongoDB connection string | - |

## Database Collections

### Pages Collection
Stores farm information and settings:
```json
{
  "FARM_NAME": "Your Farm Name",
  "EMAIL": "contact@yourfarm.com",
  "PHONE_NUMBER": "+1234567890",
  "PAGE_URL": "www.yourfarm.com",
  "YEAR": "2024"
}
```

### Admin Emails Collection
Stores admin email addresses for notifications:
```json
{
  "ADMINEMAILS": [
    "admin1@yourfarm.com",
    "admin2@yourfarm.com",
    "admin3@yourfarm.com"
  ]
}
```

## API Usage

### Send Thank You Email
```bash
POST /api/thankYouTemplate
Content-Type: application/json

{
  "recipientEmail": "customer@example.com",
  "recipientName": "John Doe",
  "message": "I'm interested in your services"
}
```

## Deployment

This project uses GitHub Actions for automatic deployment. Simply push to the main branch to trigger deployment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the ISC License.

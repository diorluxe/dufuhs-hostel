# Dufuhs Hostel Management System

A comprehensive responsive hostel website with room allocation portal and backend API for university students.

## Features

### Frontend (Current Implementation)
- ✅ Responsive homepage with hero section and navigation
- ✅ Hostel information page
- ✅ Room types and amenities showcase
- ✅ Rules and regulations page
- ✅ Contact page with functional form
- ✅ Mock application form
- ✅ Room allocation portal with login system
- ✅ Interactive room selection and booking
- ✅ Print functionality for reservations

### Backend API (Ready for Implementation)
- 🔄 Student registration and authentication
- 🔄 Hostel application management
- 🔄 Room allocation system
- 🔄 Admin dashboard
- 🔄 Database integration (MongoDB)

## Project Structure

```
dufuhs-hostel/
├── index.html              # Homepage with hero and portal access
├── hostel-info.html        # Hostel information page
├── room-types.html         # Room types and amenities
├── rules.html              # Rules and regulations
├── contact.html            # Contact information and form
├── application.html        # Hostel application form
├── styles.css              # Main stylesheet
├── carousel.js             # Image carousel functionality
├── script.js               # Room allocation logic
├── server.js               # Backend API server
├── package.json            # Node.js dependencies
├── API_README.md           # API documentation
└── logo/                   # Logo and image assets
```

## Getting Started

### Frontend Only (Current Implementation)
1. Open `index.html` in your web browser
2. Navigate through the different pages using the menu
3. Test the room allocation portal by clicking "Enter Allocation Portal"
4. Fill out the hostel application form

### Full Stack Implementation (Optional)
1. **Install Backend Dependencies:**
   ```bash
   npm install
   ```

2. **Set up Environment Variables:**
   Create a `.env` file:
   ```
   MONGODB_URI=mongodb://localhost:27017/hostel-db
   JWT_SECRET=your-secret-key-here
   PORT=3000
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running on your system

4. **Start the Backend Server:**
   ```bash
   npm start
   ```

5. **Open Frontend:**
   The website is fully functional with all features working properly.

## Usage

### For Students
1. Visit the homepage
2. Fill out the application form
3. Wait for approval
4. Use the allocation portal to select a room
5. Print your reservation

### For Administrators
- Access admin endpoints (to be implemented)
- Manage student applications
- View reports and statistics
- Allocate rooms manually if needed

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/login` - Student login

### Applications
- `POST /api/applications` - Submit application
- `GET /api/applications/:id` - Get application status

### Rooms
- `GET /api/rooms` - Get available rooms
- `POST /api/rooms/allocate` - Allocate room

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics

## Technologies Used

### Frontend
- HTML5
- CSS3 (Responsive Design)
- Vanilla JavaScript
- Image Carousel

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- CORS

## Future Enhancements

- [ ] Payment integration for hostel fees
- [ ] Email notifications
- [ ] Admin dashboard UI
- [ ] Real-time room availability
- [ ] Student portal for profile management
- [ ] Mobile app companion
- [ ] Advanced reporting and analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for educational purposes.

## Support

For questions or issues, please contact the development team or create an issue in the repository.
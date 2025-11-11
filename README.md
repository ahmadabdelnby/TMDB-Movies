# 🎬 TMDB Movies Explorer

A modern, feature-rich movie exploration application built with React, Redux Toolkit, and The Movie Database (TMDB) API. Browse trending movies, manage your favorites, and explore detailed movie information with a sleek, responsive interface.

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=flat&logo=react)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.9.0-764ABC?style=flat&logo=redux)
![Vite](https://img.shields.io/badge/Vite-7.1.5-646CFF?style=flat&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## ✨ Features

### 🎯 Core Functionality
- **Trending Movies**: Browse the latest trending movies and TV shows
- **Advanced Search**: Real-time search with instant results
- **Movie Details**: View comprehensive information about any movie/show
- **Favorites System**: Add/remove movies to your personal collection with Redux
- **Pagination**: Navigate through thousands of movies with smooth pagination
- **Responsive Design**: Fully responsive UI that works on all devices

### 🚀 Advanced Features
- **Redux State Management**: Centralized state with Redux Toolkit
- **React Hook Form**: Advanced form validation with error handling
- **Performance Optimization**: 
  - React.memo for component memoization
  - useMemo for expensive calculations
  - Lazy loading and code splitting
- **Local Storage Persistence**: Favorites persist across sessions
- **Loading States**: Smooth loading animations and transitions
- **Error Handling**: Graceful error handling throughout the app

### 🎨 User Interface
- **Black & Orange Theme**: Modern, eye-catching color scheme
- **Smooth Animations**: CSS transitions and keyframe animations
- **Interactive Components**: Hover effects, active states, and visual feedback
- **Movie Cards**: Beautiful card design with poster images and ratings
- **Modal Windows**: Detailed movie information in elegant modals
- **Navigation Bar**: Intuitive navigation with active state indicators

## 🛠️ Tech Stack

### Frontend Framework
- **React 19.1.1** - UI library
- **React Router DOM 7.8.2** - Client-side routing
- **Vite 7.1.5** - Build tool and dev server

### State Management
- **Redux Toolkit 2.9.0** - State management
- **React Redux 9.2.0** - React bindings for Redux

### Form Handling
- **React Hook Form 7.63.0** - Form validation and management
- **@hookform/devtools** - Development tools for debugging forms

### HTTP Client
- **Axios** - Promise-based HTTP client

### UI Framework
- **Bootstrap 5.3.8** - CSS framework
- **React Bootstrap 2.10.10** - Bootstrap components for React
- **React Icons 5.5.0** - Icon library

### Development Tools
- **ESLint 9.33.0** - Code linting
- **@vitejs/plugin-react-swc** - Fast Refresh with SWC
- **TypeScript Config** - Type definitions

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/ahmadabdelnby/TMDB-Movies.git
cd TMDB-Movies
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file in the root directory (if needed for additional configuration)

4. **Start development server**
```bash
npm run dev
```

5. **Open in browser**
Navigate to `http://localhost:5173`

## 🎯 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🏗️ Project Structure

```
TMDB-Movies/
├── public/
│   ├── images/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── footer/
│   │   ├── layout/
│   │   ├── loader/
│   │   ├── movies/
│   │   │   ├── MovieCard.jsx
│   │   │   ├── Movies.jsx
│   │   │   ├── MovieModal.jsx
│   │   │   └── Pagination.jsx
│   │   └── navbar/
│   ├── context/
│   │   └── FavorieteContext.jsx
│   ├── Features/
│   │   ├── favoriteSlice.js
│   │   ├── contactSlice.js (Day 6)
│   │   └── store.js
│   ├── pages/
│   │   ├── About/
│   │   ├── ContactUs/
│   │   ├── Favorites/
│   │   ├── Home/
│   │   └── MovieDetails/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── eslint.config.js
├── vite.config.js
└── package.json
```

## 🔑 API Integration

This project uses [The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api).

### API Endpoints Used:
- **Trending**: `/trending/all/day` - Get trending movies/shows
- **Movie Details**: `/movie/{id}` - Get detailed movie information
- **TV Details**: `/tv/{id}` - Get detailed TV show information

### API Features:
- Pagination support
- High-quality poster images
- Comprehensive movie metadata
- Real-time trending data

## 💡 Key Features Implementation

### Day 6 Tasks (Advanced React Patterns)

1. **React Hook Form with Validation**
   - Location: `src/pages/ContactUs/ContactUs.jsx`
   - Features: Field-level validation, custom error messages
   - Validation Rules: Required fields, min length, email pattern

2. **Redux Async Thunks**
   - Location: `src/Features/contactSlice.js`
   - Features: Axios integration, loading states, error handling
   - API: Mock endpoint with JSONPlaceholder

3. **useMemo for Performance**
   - Location: `src/pages/Favorites/Favorite.jsx`
   - Features: Average rating calculation
   - Optimization: Only recalculates when favorites change

4. **React.memo Optimization**
   - Location: `src/components/movies/MovieCard.jsx`
   - Features: Prevents unnecessary re-renders
   - Performance: Optimized for large movie lists

## 🎨 Styling

### Theme
- **Primary Color**: #ff6600 (Orange)
- **Secondary Color**: #1a1a1a (Black)
- **Accent**: #ff8533 (Light Orange)
- **Background**: Linear gradients with dark theme

### CSS Features
- CSS Grid and Flexbox for layouts
- CSS animations and transitions
- Responsive breakpoints
- Custom scrollbars
- Hover effects and active states

## 🔒 State Management

### Redux Store Structure
```javascript
{
  favorites: {
    items: [],        // Array of favorite movies
    loading: false,
    error: null
  },
  contact: {
    loading: false,
    success: false,
    error: null,
    submissions: []
  }
}
```

### Redux Slices
- **favoriteSlice**: Manages favorite movies
- **contactSlice**: Handles form submissions (Day 6)

## 🚀 Performance Optimizations

- **Code Splitting**: Dynamic imports for routes
- **React.memo**: Memoized components to prevent unnecessary re-renders
- **useMemo**: Optimized expensive calculations
- **Image Optimization**: Lazy loading with fallback images
- **Debouncing**: Search input debouncing
- **Local Storage**: Persistent state without API calls

## 🧪 Testing

The application includes:
- Form validation testing
- Redux state management
- Component rendering
- API integration testing

## 📱 Responsive Design

Breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Ahmad Abdelnaby**
- GitHub: [@ahmadabdelnby](https://github.com/ahmadabdelnby)

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the API
- [React](https://reactjs.org/) for the amazing framework
- [Redux Toolkit](https://redux-toolkit.js.org/) for state management
- [Vite](https://vitejs.dev/) for the blazing fast build tool

## 📞 Support

For support, email or open an issue in the GitHub repository.

---

⭐ If you found this project helpful, please give it a star!

**Built with ❤️ using React & Redux**

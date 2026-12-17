# Portfolio Project Structure

```
frontend/
├── public/
│   └── cv.pdf                    # Your CV file (add this)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation with dark mode toggle
│   │   ├── Hero.jsx             # Hero section with intro
│   │   ├── About.jsx            # About section with education
│   │   ├── Skills.jsx           # Skills with progress bars
│   │   ├── Projects.jsx         # Project showcase
│   │   ├── Experience.jsx       # Work experience timeline
│   │   ├── Certificates.jsx     # Certificates and achievements
│   │   ├── Contact.jsx          # Contact form and info
│   │   └── Footer.jsx           # Footer with social links
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind configuration
├── vite.config.js               # Vite configuration
├── postcss.config.js            # PostCSS configuration
└── README.md                    # Documentation

## Component Breakdown

### Navbar
- Sticky navigation
- Dark/Light mode toggle
- Mobile responsive menu
- Smooth scroll to sections

### Hero
- Name and title
- Call-to-action buttons
- Social media links
- Download CV button

### About
- Personal introduction
- Education details (GPA: 3.66)
- Career goals

### Skills
- Frontend: React, JavaScript, HTML, CSS, Tailwind
- Backend: Node.js, Express, REST APIs
- Database: MongoDB, Mongoose
- Tools: Git, Figma, Postman, Vite
- Animated progress bars

### Projects
- Vehicle Insurance Management System (VIMS)
- Accident Management & Chapa Payment Integration
- E-Commerce MERN Application
- Task Management Dashboard
- GitHub and live demo links

### Experience
- Internships and work experience
- Academic projects
- Responsibilities and achievements

### Certificates
- MERN Stack Development
- React Complete Guide
- Node.js Backend Development
- UI/UX Design Fundamentals
- MongoDB Database Administration
- Git & GitHub Essentials

### Contact
- Email: yordanosenawagaw@gmail.com
- Phone: +251 924 726 177
- Contact form
- Location info

### Footer
- Social media links
- Copyright information
```

## Customization Guide

1. **Update Personal Info:**
   - Edit contact details in Contact.jsx
   - Update social links in Hero.jsx and Footer.jsx

2. **Add Projects:**
   - Edit projects array in Projects.jsx
   - Add project images to public folder

3. **Update Experience:**
   - Modify experiences array in Experience.jsx

4. **Add Certificates:**
   - Update certificates array in Certificates.jsx

5. **Change Colors:**
   - Edit tailwind.config.js for theme colors

6. **Add CV:**
   - Place your CV as cv.pdf in public folder

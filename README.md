# Portfolio Website

A modern, responsive portfolio website with black background and yellow accents, built with HTML5, CSS3, and JavaScript.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Semantic HTML5**: Uses semantic HTML elements for better accessibility and SEO
- **Modern CSS**: Custom CSS with CSS variables, flexbox, and grid layouts
- **Interactive JavaScript**: Hamburger menu, image carousel, form validation, and smooth animations
- **Accessibility**: ARIA labels, keyboard navigation, and proper focus indicators
- **Yellow & Black Theme**: Black background with yellow outlines and accents as requested

## Pages

1. **Home** (`index.html`) - Introduction and quick links
2. **About Me** (`about.html`) - Personal background, education, and interests
3. **Projects** (`projects.html`) - Project showcase with carousel (at least 3 projects)
4. **Skills** (`skills.html`) - Technical skills with progress bars
5. **Contact** (`contact.html`) - Contact form with validation

## File Structure

```
portfolio-website/
├── index.html          # Home page
├── about.html          # About Me page
├── projects.html       # Projects page
├── skills.html         # Skills page
├── contact.html        # Contact page
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
├── README.md           # This file
└── assets/             # Image assets folder (create this folder and add your images)
    ├── profile.jpg     # Profile picture (optional)
    ├── project1.jpg    # Project screenshots (optional)
    ├── project2.jpg
    └── project3.jpg
```

## Setup Instructions

1. Clone or download this repository
2. Create an `assets` folder in the root directory
3. Add your images to the `assets` folder (optional - placeholder SVGs will be used if images are missing)
4. Open `index.html` in a web browser to view the website locally

## Deployment to GitHub

1. Create a GitHub account (if you don't have one)
2. Create a new repository on GitHub (e.g., `portfolio-website`)
3. Initialize the repository with a README.md file (you already have one)
4. Upload all your files:
   - All HTML files (index.html, about.html, projects.html, skills.html, contact.html)
   - styles.css
   - script.js
   - assets folder (if you have images)
   - README.md

### Using GitHub Desktop:
1. Open GitHub Desktop
2. Click "File" → "Add Local Repository"
3. Select your portfolio-website folder
4. Commit your changes
5. Click "Publish repository"

### Using Git Commands:
```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
git push -u origin main
```

## Deployment to Vercel

1. Go to [Vercel](https://vercel.com) and sign in using your GitHub credentials
2. Click "New Project"
3. Import your portfolio repository from GitHub
4. Vercel will automatically detect it as a static HTML/CSS/JS site
5. Confirm the settings:
   - **Framework Preset**: Other
   - **Root Directory**: `/` (leave as default)
   - **Build Command**: Leave empty (not needed for static sites)
   - **Output Directory**: Leave empty (not needed for static sites)
6. Click "Deploy"
7. Once deployed, Vercel will provide you with a live URL like: `https://yourprojectname.vercel.app`

## Testing Your Deployed Website

After deployment, test the following:

- ✅ All pages load correctly
- ✅ Navigation works on all pages
- ✅ Hamburger menu works on mobile devices
- ✅ Project carousel functions properly
- ✅ Contact form validation works
- ✅ All images and links are working
- ✅ Website is responsive on different screen sizes
- ✅ Keyboard navigation works
- ✅ All interactive elements function correctly

## Customization

### Update Contact Information
Edit `contact.html` and update:
- Email address
- Phone number
- Location
- Social media links

### Update Projects
Edit `projects.html` to:
- Change project names and descriptions
- Update GitHub and demo links
- Add or remove projects

### Update Skills
Edit `skills.html` to:
- Modify skill percentages
- Add or remove skills
- Update skill categories

### Update Personal Information
Edit `about.html` to:
- Change personal background text
- Update education information
- Modify interests and hobbies

### Change Colors
Edit `styles.css` and modify the CSS variables:
```css
:root {
    --bg-primary: #000000;      /* Main background */
    --accent-color: #ffd700;    /* Yellow accent */
    --border-color: #ffd700;    /* Yellow borders */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.

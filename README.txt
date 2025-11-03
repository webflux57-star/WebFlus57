================================================================================
WEBFLUX57 - CORPORATE LANDING PAGE
Deployment & Configuration Guide
================================================================================

PROJECT OVERVIEW
-----------------
This is a complete, production-ready static landing page for WebFlux57 - a web 
and app development startup. The site includes:

- Responsive design (mobile, tablet, desktop)
- Dark/Light theme toggle with localStorage persistence
- Smooth scroll animations and fade-in effects
- Functional contact form with Formspree and Netlify support
- SEO optimized with meta tags
- Fully accessible (WCAG compliant)

FILE STRUCTURE
--------------
WebFlux57/
├── index.html          - Main HTML file
├── css/
│   └── styles.css      - All styles (responsive, themes, animations)
├── js/
│   └── app.js          - JavaScript functionality
├── assets/
│   ├── logo.png        - Company logo
│   └── favicon.ico     - Site favicon
└── README.txt          - This file


CONFIGURATION STEPS
-------------------

1. CONTACT FORM SETUP
---------------------

A) FOR FORMSPREE (Recommended for most hosting):
   1. Go to https://formspree.io and create a free account
   2. Create a new form to get your form ID
   3. Open index.html
   4. Find this line (~line 134):
      action="https://formspree.io/f/YOUR_FORM_ID"
   5. Replace YOUR_FORM_ID with your actual Formspree form ID
      Example: action="https://formspree.io/f/xjvzypqr"
   6. Save the file

B) FOR NETLIFY FORMS (Only if deploying on Netlify):
   1. The form already has data-netlify="true" attribute
   2. The form includes a hidden form-name field
   3. No additional configuration needed
   4. Netlify will automatically handle form submissions
   5. You can view submissions in your Netlify dashboard

IMPORTANT: If you're not using Netlify, you MUST configure Formspree.
Currently, the form will show a demo success message.


2. UPDATING CONTACT INFORMATION
--------------------------------
Open index.html and update the following:

- Email: Search for "webflux57@gmail.com" and replace (appears multiple times)
- Phone: Search for "+91 91565 78252" and "+91 81809 07632" and replace
- Location: Search for "Kolhapur, India" and replace

These appear in:
- Contact section (~line 227-244)
- Footer section (~line 260-280)


3. UPDATING SOCIAL MEDIA LINKS
-------------------------------
Open index.html and find the footer section (~line 270):
Each social link currently points to "#"
Replace with your actual URLs:
- Facebook: https://facebook.com/yourpage
- Twitter: https://twitter.com/yourhandle
- LinkedIn: https://linkedin.com/company/yourcompany
- Instagram: https://instagram.com/yourhandle


4. GOOGLE ANALYTICS (OPTIONAL)
-------------------------------
To add Google Analytics tracking:

1. Get your Google Analytics tracking ID (G-XXXXXXXXXX)
2. Open index.html
3. Add this code RIGHT BEFORE the </head> tag (around line 31):

<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>

Replace G-XXXXXXXXXX with your actual tracking ID.


DEPLOYMENT OPTIONS
------------------

OPTION A: NETLIFY (Easiest - Drag & Drop)
------------------------------------------
1. Go to https://app.netlify.com and sign up/login
2. Drag the entire WebFlux57 folder onto the Netlify dashboard
3. Your site will be live in seconds!
4. If you configured Netlify forms, they'll work automatically
5. You can set up a custom domain later in settings

OPTION B: VERCEL
----------------
1. Go to https://vercel.com and sign up/login
2. Click "Add New" → "Project"
3. Import from GitHub (recommended) or upload files
4. Click "Deploy"
5. Your site will be live in seconds!

NOTE: Vercel does NOT support Netlify forms. Use Formspree instead.

OPTION C: NETLIFY DROP
----------------------
1. Go to https://app.netlify.com/drop
2. Simply drag your WebFlux57 folder onto the page
3. Deployment happens automatically

OPTION D: GITHUB PAGES
-----------------------
1. Create a new GitHub repository
2. Upload all files to the repository
3. Go to Settings → Pages
4. Select your branch (usually "main")
5. Your site will be available at username.github.io/repository-name

OPTION E: ANY STATIC HOSTING
----------------------------
This site works on any static hosting service:
- AWS S3
- Google Cloud Storage
- Azure Static Websites
- Your own web server

Simply upload all files to your hosting location.


CUSTOMIZATION TIPS
------------------

1. CHANGE COLORS
   Open css/styles.css and look for the :root section (~line 27-47)
   Update the CSS variables to match your brand:
   - --primary-color: Main brand color
   - --secondary-color: Accent color
   - --accent-color: Secondary accent

2. CHANGE FONTS
   Open index.html and find the Google Fonts link (~line 21)
   Replace "Inter" with your preferred font
   Or remove the link to use system fonts

3. ADD MORE SECTIONS
   The code is well-commented. Look for section divs in index.html
   Add your HTML, then add corresponding CSS in styles.css
   Follow the existing pattern for animations

4. CUSTOMIZE ANIMATIONS
   Open js/app.js and css/styles.css
   Animation timings are in CSS (transition variables)
   Intersection Observer handles scroll-triggered animations


BROWSER SUPPORT
---------------
✓ Chrome (latest)
✓ Firefox (latest)
✓ Safari (latest)
✓ Edge (latest)
✓ Mobile browsers (iOS Safari, Chrome Mobile)

The site gracefully degrades on older browsers.


PERFORMANCE
-----------
- Page size: ~500 KB (excluding logo)
- All animations use CSS transforms (GPU accelerated)
- Lazy loading ready for images (add loading="lazy" if needed)
- No external JavaScript dependencies except fonts
- Optimized for Core Web Vitals


ACCESSIBILITY
-------------
✓ Semantic HTML
✓ ARIA labels on interactive elements
✓ Keyboard navigation support
✓ Visible focus states
✓ Alt text on images
✓ Skip links (can be added)
✓ Screen reader friendly


TROUBLESHOOTING
---------------

PROBLEM: Theme toggle not working
SOLUTION: Check browser console for JavaScript errors. Ensure app.js loads.

PROBLEM: Form not submitting
SOLUTION: Make sure you replaced YOUR_FORM_ID in the form action attribute.
          Check browser console for errors.

PROBLEM: Animations not working
SOLUTION: Disable browser ad blockers. Check JavaScript is enabled.

PROBLEM: Mobile menu not opening
SOLUTION: Clear browser cache. Check CSS/JS files are loading properly.

PROBLEM: Dark mode not persisting
SOLUTION: Check localStorage is enabled in browser settings.


CONTACT
-------
For questions about this landing page template:
- Email: webflux57@gmail.com
- Website: Your deployed URL

Technical support: Check browser console (F12) for error messages.


LICENSE
-------
This template is provided as-is for WebFlux57.
Modify and use freely for your business.


REVISION HISTORY
----------------
Version 1.0 - Initial release
- Complete responsive design
- Dark/Light theme support
- Contact form with Formspree and Netlify
- Smooth scroll animations
- SEO optimized
- Fully accessible

================================================================================
END OF README
================================================================================


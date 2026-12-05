# JK Skills Hub (React version)

Same design as the original HTML site: `src/css/style.css` is the original stylesheet, unchanged
(only the hero image path was updated to `/assets/img/wr.jpg`).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
public/assets/img/        images (same files as before)
src/
  main.jsx                entry point (Router + provider)
  App.jsx                 routes
  context.jsx             login session + toast message
  data.js                 courses, categories, faculty, services (was js/data.js)
  utils.js                localStorage helpers, form validation
  css/style.css           original stylesheet
  components/             Header, Footer, Layout, Common (banner, CTA, course card...)
  pages/                  Home, About, Courses, CourseDetails, ServicePage,
                          Contact, Login, Signup, Dashboard
```

## URL changes

| Old file                 | New route               |
| ------------------------ | ----------------------- |
| index.html               | /                       |
| about.html               | /about                  |
| courses.html             | /courses                |
| course-details.html?id=  | /course-details?id=     |
| thesis-writing.html      | /thesis-writing         |
| charitable-education.html| /charitable-education   |
| immigration.html         | /immigration            |
| contact.html             | /contact                |
| login.html / signup.html | /login / /signup        |
| dashboard.html           | /dashboard              |

Login, signup, enrolment and progress still use localStorage with the same keys
(`jk_users`, `jk_session`, `jk_enrolled_<email>`), so the Django + MongoDB backend can replace
them later.

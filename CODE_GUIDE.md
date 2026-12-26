# Alberto Watches: code guide (briefing ke liye)

## Website kaise chalani hai
index.html kholo. XML aur JSON files asal mein parhne ke liye VS Code ka "Live Server" use karo.
Seedha double-click karne par browser files parhne nahi deta, to data-fallback.js wali copy dikhti hai.

## Folders
- index.html: tamam pages (har page aik <section>)
- source/css: style.css (design), extra.css (naye effects)
- source/js: hamara code
- source/lib: bahar ki libraries (Bootstrap grid, jQuery, React, Three.js). Ye hum ne nahi likhin.
- source/data: services.xml, showrooms.json, registrations.json
- source/images, source/video

## JS files
| File | Kaam |
|---|---|
| main.js | Page routing, products, form save, ticker |
| hero-3d.js | 3D watch aur gallery (Three.js) |
| brands-stores.js | Brands, Technology, Store map |
| about.js | About page slideshow |
| home-effects.js | Liquid buttons, photo trail |
| register-watch.js | Scroll wali ghari |
| reveal.js | Page entrance animation, lamp |
| contact.js | Contact cards, paper plane |
| admin.js | Admin login aur dashboard (React + jQuery, XML, JSON) |
| data-fallback.js | XML/JSON ki copy |
| image-data.js | Images ka data (parhne ke liye nahi) |

## Technology kahan use hui
- HTML5: section, video, canvas, form validation
- CSS: variables, grid, flexbox, animations
- Bootstrap: grid (row, col-lg-6) Contact aur Register data panel mein. Sirf grid wali file, taake design na bigre.
- JavaScript: routing (location.hash), localStorage
- jQuery: service-desk.js mein $.ajax, $.parseXML
- React: ServiceDesk component (useState, useEffect)
- XML: source/data/services.xml
- JSON: showrooms.json, registrations

## Data kaise save hota hai
1. Form submit hota hai (main.js).
2. formData() har field ki value uthata hai.
3. save() usay localStorage mein JSON bana kar rakhta hai.
4. "saved" event React panel ko batata hai, list update ho jati hai.

## Sawal jo pooche ja sakte hain
- localStorage kya hai? Browser ke andar data rakhne ki jagah; page band hone par bhi rehta hai.
- JSON.stringify / JSON.parse? Object ko text banana / text ko wapas object banana.
- React kyun? Data badle to screen khud update hoti hai.
- AI use hui? Haan, Aptech ki ijazat se.

## Web Flex page
webflex.js (Three.js glass crystals, scroll) aur webflex.css. Team photo: source/images/team-leader.png

## Admin
admin.html kholo. Accounts: source/data/admins.json (file double-click se kholne par data-fallback.js wali copy chalti hai).

## Server (data JSON files mein)
start.bat double-click karo, ya terminal mein: node server.js
Website: http://localhost:3000
Data: source/data/users.json, logins.json, orders.json, messages.json

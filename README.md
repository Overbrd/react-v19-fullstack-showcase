# React v19 Fullstack Showcase

A modern, full‑stack React v19 application demonstrating real‑world architecture, dynamic routing, API‑driven UI, and a clean product catalog experience.  
This project highlights senior‑level React patterns, a lightweight PHP backend, and a scalable data model built around **products**, **categories**, and **suppliers**.

---

## 🚀 Live Demo
**Netlify Deployment:**  
https://react-v19-fullstack-showcase-mlind.netlify.app/

---

## 📦 Tech Stack

### **Frontend**
- React **19**
- React Router
- Modern ES modules
- Component‑driven UI architecture
- Responsive layout + mobile drawer navigation
- Dynamic product pages
- Category & supplier filtering

### **Backend**
- PHP 8 REST API
- JSON endpoints:
  - `/products`
  - `/categories`
  - `/suppliers`
- cPanel hosting
- Apache server
- Static asset hosting for product images

### **Core Architecture**
- Structured product catalog (JSON)
- Category definitions with slugs
- Supplier metadata (name, logo, description)
- Separation of concerns:
  - React frontend (Netlify)
  - PHP API backend (cPanel)
- Clean, scalable folder structure

---

## 📁 Project Structure

/src  
/components  
/pages  
/routes  
/hooks  
/styles  
/public  
/api (remote PHP backend)  


---

## 🔗 API Overview

The backend exposes three primary endpoints:

| Endpoint        | Description                     |
|-----------------|---------------------------------|
| `/products`     | Returns full product catalog    |
| `/categories`   | Returns category definitions    |
| `/suppliers`    | Returns supplier metadata       |

All responses are JSON and optimized for fast client‑side rendering.

---

## 🧭 Features

- Dynamic product detail pages  
- Category‑based filtering  
- Supplier‑based filtering  
- Mobile‑first navigation  
- Clean, reusable UI components  
- Error handling + loading states  
- Fully decoupled frontend + backend  

---

## 🛠️ Installation

```bash
npm install
npm start

Runs the app in development mode at:  

http://localhost:3000  

Build  

npm run build  

Outputs a production‑ready build to /build.  

Deployment  

This project uses a dual‑deployment architecture:  

Frontend: Netlify  

Backend API: cPanel (PHP 8)  

The frontend fetches live data from the remote PHP API.  

Future Enhancements  

Search functionality  

Supplier detail pages  

Product reviews  

Pagination & sorting  

Admin dashboard (React 19 + API)  

Author  

Matthew C. Lind  
Senior Web Developer  
https://matthewlind.com  

License  
MIT License  

# 🛍️ Shopora — Full Stack E-Commerce Application

![Shopora Banner](https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=1200&h=300&fit=crop)

> A modern full stack e-commerce platform built with **React JS** frontend and **Django REST API** backend with **MySQL** database.

---

## 🔗 Live Demo & Links

| | Link |
|---|---|
| 🐙 GitHub | [github.com/VidhyagowdaR/Shopora](https://github.com/VidhyagowdaR/Shopora) |
| 👩‍💻 Developer | Vidhya R |

---

## 📸 Screenshots

### 🏠 Home Page
- Hero slider with auto-sliding images
- Category tiles (Men's Fashion, Women's Fashion, Accessories, New Arrivals)
- Featured Products grid (4 per row)

### 🛍️ Products Page
- Search, filter by category, price range, and rating
- Sort by price and rating
- Real-time filtering with Clear Filters button

### 🛒 Cart Page
- Add/remove products
- Quantity controls
- Order summary with total price
- Login protection before checkout

### 🔐 Login / Register Page
- Toggle between Login and Register
- Form validation
- JWT authentication with Django backend

### 💳 Checkout Page
- 3-step checkout (Shipping → Payment → Success)
- Form validation
- Clears cart on successful order

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| ⚛️ React JS (Vite) | UI Framework |
| 🔀 React Router DOM | Page Navigation |
| 🔴 Redux Toolkit | Cart State Management |
| 🎨 CSS Modules | Styling |
| 📦 React Icons | Icons |

### Backend
| Technology | Purpose |
|---|---|
| 🐍 Python / Django | Web Framework |
| 🔌 Django REST Framework | REST API |
| 🗄️ MySQL | Database |
| 🔐 JWT (SimpleJWT) | Authentication |
| 🌐 CORS Headers | Cross Origin Requests |

---

## 📁 Project Structure

```
shopora/
├── frontend/                   ← React JS App (Vite)
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Navbar.css
│       │   ├── Footer.jsx
│       │   ├── Footer.css
│       │   ├── ProductCard.jsx
│       │   └── ProductCard.css
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Products.jsx
│       │   ├── ProductDetail.jsx
│       │   ├── Cart.jsx
│       │   ├── Login.jsx
│       │   ├── Checkout.jsx
│       │   └── About.jsx
│       ├── redux/
│       │   ├── store.js
│       │   └── cartSlice.js
│       ├── App.jsx
│       └── main.jsx
│
└── backend/                    ← Django REST API
    ├── shopora/
    │   ├── settings.py
    │   └── urls.py
    ├── products/
    │   ├── models.py
    │   ├── views.py
    │   ├── serializers.py
    │   └── urls.py
    ├── users/
    │   ├── models.py
    │   ├── views.py
    │   ├── serializers.py
    │   └── urls.py
    ├── seed_products.py
    └── manage.py
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.10+
- Node.js 18+
- MySQL Server
- Git

---

### 🔧 Backend Setup

**Step 1 — Clone the repository:**
```bash
git clone https://github.com/VidhyagowdaR/Shopora.git
cd Shopora/backend
```

**Step 2 — Create virtual environment:**
```bash
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux
```

**Step 3 — Install dependencies:**
```bash
pip install django djangorestframework django-cors-headers mysqlclient PyJWT djangorestframework-simplejwt
```

**Step 4 — Create MySQL database:**
```sql
CREATE DATABASE shopora_db;
```

**Step 5 — Update database settings in `shopora/settings.py`:**
```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'shopora_db',
        'USER': 'root',
        'PASSWORD': 'your_password',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

**Step 6 — Run migrations:**
```bash
python manage.py makemigrations
python manage.py migrate
```

**Step 7 — Create superuser:**
```bash
python manage.py createsuperuser
```

**Step 8 — Seed products (optional):**
```bash
python seed_products.py
```

**Step 9 — Run the server:**
```bash
python manage.py runserver
```

Backend running at: `http://127.0.0.1:8000`

---

### 🎨 Frontend Setup

**Step 1 — Go to frontend folder:**
```bash
cd Shopora/frontend
```

**Step 2 — Install dependencies:**
```bash
npm install
```

**Step 3 — Run the app:**
```bash
npm run dev
```

Frontend running at: `http://localhost:5173`

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products/` | Get all products |
| GET | `/api/products/:id/` | Get single product |
| POST | `/api/auth/register/` | Register new user |
| POST | `/api/auth/login/` | Login user |
| GET | `/api/auth/profile/` | Get user profile (JWT required) |

---

## ✨ Features

- ✅ **Product Listing** — Browse 25+ products across 4 categories
- ✅ **Search & Filter** — Filter by category, price range, and rating
- ✅ **Product Detail** — Detailed product page with stock status
- ✅ **Shopping Cart** — Add/remove items with Redux state management
- ✅ **User Authentication** — Register/Login with JWT tokens
- ✅ **Protected Checkout** — Login required to place orders
- ✅ **3-Step Checkout** — Shipping → Payment → Order Success
- ✅ **Hero Slider** — Auto-sliding banner with navigation arrows
- ✅ **Admin Panel** — Django admin for product management
- ✅ **Responsive Design** — Clean modern UI with orange theme

---

## 🔐 Authentication Flow

```
User registers/logs in
        ↓
Django verifies credentials
        ↓
JWT token returned
        ↓
React stores token in localStorage
        ↓
Token sent with protected requests
        ↓
Django verifies token → access granted
```

---

## 🗄️ Database Models

### Product Model
```
id, name, price, category, rating, image, description, stock, created_at
```

### User Model (Custom AbstractUser)
```
id, name, email, password, phone, created_at
```

---

## 🎨 Color Theme

| Color | Hex | Usage |
|---|---|---|
| Orange | `#F26522` | Primary / Buttons |
| Dark | `#1a1a1a` | Text / Footer |
| Blue | `#1B3A6B` | Secondary buttons |
| Gray | `#f5f5f5` | Background |

---

## 👩‍💻 Developer

**Vidhya R**
- 🐙 GitHub: [github.com/VidhyagowdaR](https://github.com/VidhyagowdaR)
- 💼 LinkedIn: [linkedin.com/in/vidhya-r](https://linkedin.com/in/vidhya-r)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

⭐ **If you found this project helpful, please give it a star on GitHub!** ⭐
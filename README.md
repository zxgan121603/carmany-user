# 🚗 Car Marketplace & Valuation Platform

A **full-stack web application** that serves as both a **car marketplace** and an **AI-powered car valuation tool**.  
This platform provides a **transparent, efficient, and user-friendly experience** for both buyers and sellers of pre-owned vehicles.

---

## ✨ Features

### 🔹 For Buyers (Car Marketplace)
- **Detailed Listings**: View specifications, mileage, and pricing for each car.  
- **AI-Powered Inspection Report**: Easy-to-read score & visual analysis of detected damage.  
- **Interactive Loan Calculator**: Estimate monthly loan payments with a formula tailored for **Malaysian loans**:  Monthly Payment = Loan Amount * (1 + APR * (Loan Tenure Months / 12)) / Loan Tenure Months

- **Market Trends**: Analyze pricing trends for similar cars.

### 🔹 For Sellers (Valuation & Selling)
- **Instant Price Prediction**: Estimate market value using a machine learning model.  
- **Automated Damage Analysis**: Upload car photos to get a condition score with visual highlights of damage.  
- **Simple Listing Process**: Enter car details, model predictions & inspection results, then save to the database.

---

## 💻 Technology Stack

### 🎨 Frontend
- [Next.js](https://nextjs.org/) – React framework for fast, scalable UI  
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first styling  
- [shadcn/ui](https://ui.shadcn.com/) – Accessible pre-styled components  

### ⚙️ Backend & Machine Learning
- [Python](https://www.python.org/) – Core ML & backend logic  
- [FastAPI](https://fastapi.tiangolo.com/) – High-performance Python API framework  
- [scikit-learn](https://scikit-learn.org/) – Car price prediction model  
- [YOLO](https://pjreddie.com/darknet/yolo/) – Image-based damage analysis  

### 🗄️ Database
- [MongoDB](https://www.mongodb.com/) – Flexible NoSQL database for listings & user data  

---

## 🔍 How It Works

### 📝 Car Detail Page
1. User opens a car’s page → data is fetched using its ID.  
2. Next.js frontend calls API (FastAPI → MongoDB).  
3. Car details & inspection report are displayed.  
4. Loan calculator computes payments instantly as user adjusts inputs.  

### 🚗 Sell Car Page
1. User fills car details & uploads photos.  
2. FastAPI backend predicts car price (ML model).  
3. YOLO model analyzes uploaded photos for damage.  
4. Confirmed details are saved into MongoDB as a listing.  

---

## 🚀 Getting Started

### ✅ Prerequisites
- Node.js (LTS)  
- Python 3.8+  
- MongoDB (local or cloud instance)  

### 🔧 Setup

**1. Clone the repository**
```bash
git clone [your_repo_url]
cd [your_repo_name]
```

**2. Set up MongoDB**
	•	Start local MongoDB OR connect to a cloud instance.
	•	Create a .env.local file in the root directory:
 ```bash
MONGODB_URI=your_mongodb_connection_string
```

**3.Backend Setup (FastAPI)**
```bash
cd backend
python -m venv venv
source venv/bin/activate   # macOS/Linux
# venv\Scripts\activate    # Windows

pip install -r requirements.txt
uvicorn main:app --reload
```

**4. Frontend Setup (Next.js)**
```bash
cd ..
npm install
npm run dev
```
**5. Access the app**
	•	Frontend: http://localhost:3000
	•	Backend: http://localhost:8000

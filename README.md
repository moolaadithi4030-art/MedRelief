# MedRelief 🩺
### Connecting People Who Need Medical Equipment With People Who Can Help

**MedRelief** is a platform built to make medical equipment more accessible to people who need it.

Sometimes, people have medical equipment they no longer use, while others struggle to find or afford the same equipment. MedRelief aims to bridge this gap by bringing donors, people in need, and NGOs together on one platform.

The idea is simple: make donating, requesting, verifying, and distributing medical equipment easier and more organised.

🌐 **Live Website:** https://medrelief-five.vercel.app/

---

## 💡 Why MedRelief?

Medical equipment can be expensive, and finding the right equipment at the right time can be difficult.

At the same time, perfectly usable equipment often remains unused in homes and organisations.

MedRelief tries to solve this problem by creating a common platform where people can donate unused equipment and others can request what they need.

NGOs act as the bridge between donors and recipients by verifying donated equipment before it becomes available to others.

---

## ✨ Features

### 👤 For Users
- Create an account and log in.
- Browse available medical equipment.
- Donate unused medical equipment.
- Request equipment based on individual needs.
- Track the status of donations and requests.
- Get an ML-based estimate of the likelihood of a request being fulfilled.

### 🏥 For NGOs
- Dedicated NGO login.
- Separate NGO dashboard.
- View incoming donations and equipment requests.
- Verify the condition of donated equipment.
- Manage equipment availability.
- Review and manage requests.
- Handle shipment and distribution updates.

### 🧠 Machine Learning Integration
MedRelief includes a Machine Learning model that estimates the likelihood of an equipment request being fulfilled.

The model uses **Calibrated Logistic Regression** and considers factors such as:
- Available equipment inventory.
- Number of competing requests.
- Distance between locations.
- Historical fulfilment rate.
- Equipment category.
- Request urgency.

The model returns a fulfilment probability along with a High, Medium, or Low prediction level.

This prediction is an estimate to help users understand their request's chances. It is not a guarantee of fulfilment.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development environment |
| Tailwind CSS / CSS | User interface styling |
| Supabase | Authentication and database |
| Python | Machine Learning |
| Scikit-learn | Model training |
| FastAPI | ML API development |
| Pandas | Data processing |
| Joblib | Saving and loading the trained model |
| Vercel | Frontend deployment |
| Render | ML API deployment |
| Git & GitHub | Version control |

---

## ⚙️ How MedRelief Works

1. A user creates an account and logs in.
2. The user can either donate medical equipment or request equipment.
3. Donation details are submitted to the platform.
4. An NGO reviews and verifies the donated equipment.
5. Once verified, the equipment can become available for other users.
6. Users can submit requests for available equipment.
7. The ML model estimates the likelihood of fulfilling a request.
8. NGOs manage the request and coordinate the distribution and shipment process.

This workflow helps bring more transparency and organisation to the process.

---

## 🧠 Machine Learning Model

The ML component is built using **Calibrated Logistic Regression**.

It analyses the information associated with an equipment request and predicts the probability of fulfilment.

The trained model is saved as a `.pkl` file and loaded into a FastAPI application.

The React frontend communicates with this API to display predictions within the application.

**ML workflow:**

`Input Data → FastAPI → Trained ML Model → Fulfilment Probability → Frontend`

---

## 🚀 Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/moolaadithi4030-art/MedRelief.git
cd MedRelief
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure Supabase

Create a `.env` file in the frontend project root and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Start the frontend

```bash
npm run dev
```

### 5. Run the ML API

Open another terminal:

```bash
cd ml
pip install -r requirements.txt
uvicorn api:app --reload
```

The FastAPI documentation can be accessed at:

`http://127.0.0.1:8000/docs`

*Note: Make sure your Supabase project and trained ML model file are available before running the application.*

---

## 🌍 Deployment

MedRelief is deployed and accessible online.

- **Frontend:** Vercel
- **Database & Authentication:** Supabase
- **Machine Learning API:** Render

**Live Project:** https://medrelief-five.vercel.app/

---

## 🎯 Project Goal

MedRelief is an attempt to use technology for something meaningful.

Instead of allowing usable medical equipment to go to waste, the platform encourages people to donate it and helps connect it with those who need it.

The project combines full-stack development, database management, and machine learning to address a real-world problem.

---

## 👩‍💻 Developed By

**MedRelief** — A full-stack and machine learning project.

Built with the idea that sometimes, helping someone doesn't require something new. It just requires connecting what is available with someone who needs it.


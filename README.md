# 🌤 Weather App

A simple and responsive **React Weather Application** that displays real-time weather conditions and a 5-day forecast for any city using the **OpenWeatherMap API**.

---

## 🚀 Features

- 🌎 Search weather by city name  
- 🌡️ Real-time temperature, humidity, and wind speed  
- 🧭 5-day forecast (12:00 PM each day)  
- 🌥️ Dynamic weather icons for various conditions  
- ⚡ Error handling for invalid cities or failed API calls  
- 📱 Responsive and modern UI design  

---

## 🛠️ Tech Stack

- **React.js** (Frontend)
- **OpenWeatherMap API**
- **React Icons (Weather Icons)**  
- **CSS3** (Styling)

---

## 📦 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/shariqkhan74/weather-app.git
cd weather-app
2️⃣ Install Dependencies
npm install

3️⃣ Get Your API Key

Create a free account at OpenWeatherMap
 and generate an API key.

4️⃣ Add Your API Key

In the App.js file, replace:

const API_KEY = "Your_Secret_Key";


with your actual API key:

const API_KEY = "YOUR_REAL_API_KEY";

5️⃣ Run the App
npm start


This will start the development server on http://localhost:3000.

🧩 File Structure
weather-app/
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── components/ (optional for future expansion)
├── public/
│   ├── index.html
├── package.json
└── README.md
🌈 Example

When you enter a city name (e.g., London), you’ll see:

Current temperature and weather icon

Description (e.g., clear sky)

Humidity and wind speed

5-day forecast summary

⚠️ Common Errors
Issue	Solution
Invalid API key	Make sure you entered your correct OpenWeatherMap API key.
city not found	Ensure you typed a valid city name.
Network Error	Check your internet connection.


🧑‍💻 Author

Developed by: [Mohd Shariq Ali Khan]
💼 GitHub: https://github.com/shariqkhan74

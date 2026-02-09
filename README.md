# 🛡️ Firewall Educational Platform

An interactive educational web application that simulates a firewall environment where users can learn about, simulate, and understand various types of cyber attacks in a safe, controlled environment.

## ⚠️ IMPORTANT DISCLAIMER

**THIS APPLICATION IS FOR EDUCATIONAL PURPOSES ONLY**

- All attack simulations are sandboxed and do not execute actual malicious code
- This tool is designed to teach cybersecurity concepts in a safe environment
- Do NOT use the knowledge gained here for malicious purposes
- Unauthorized access to computer systems is illegal
- Learn responsibly and pursue ethical cybersecurity careers

## 🎯 Features

### Attack Simulations (8 Types)
- **SQL Injection**: Learn how malicious SQL queries work and how firewalls detect them
- **Cross-Site Scripting (XSS)**: Understand script injection and input sanitization
- **DDoS Attack**: Visualize request flooding and rate limiting
- **Brute Force**: See account lockout mechanisms in action
- **CSRF**: Learn about token validation and request forgery
- **Man-in-the-Middle (MITM)**: Understand encryption and certificate validation
- **Port Scanning**: See how firewalls detect network probing
- **Path Traversal**: Learn about directory traversal prevention

### Interactive Dashboard
- Real-time attack monitoring
- Live statistics and charts
- Attack history logs
- Color-coded threat levels
- Alert notifications

### Educational Content
- Detailed explanations for each attack type
- Real-world examples
- Prevention techniques
- Interactive quiz module
- Cybersecurity glossary

### Firewall Control Panel
- Toggle protection rules on/off
- Adjust sensitivity levels
- View triggered rules
- Custom rule configuration

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Firewall
```

2. **Install all dependencies**
```bash
npm run install-all
```

3. **Set up environment variables**

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/firewall-edu
NODE_ENV=development
```

4. **Start the application**
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:5173`

5. **Open your browser**
Navigate to `http://localhost:5173`

## 📁 Project Structure

```
Firewall/
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── data/          # Educational content
│   │   └── utils/         # Utility functions
│   └── package.json
├── backend/               # Node.js + Express backend
│   ├── routes/           # API routes
│   ├── models/           # Database models
│   ├── middleware/       # Firewall rules & middleware
│   ├── config/           # Configuration files
│   └── package.json
└── package.json          # Root package.json
```

## 🎓 How to Use

1. **Explore the Homepage**: Start with the overview and live statistics
2. **Choose an Attack Type**: Select from 8 different attack simulations
3. **Run Simulations**: Configure parameters and execute simulations
4. **Observe Results**: See how the firewall detects and blocks attacks
5. **Learn**: Read educational content for each attack type
6. **Test Knowledge**: Take the quiz to verify your understanding
7. **Monitor Dashboard**: View real-time logs and statistics

## 🛠️ Technology Stack

- **Frontend**: React, Vite, Tailwind CSS, Chart.js
- **Backend**: Node.js, Express, MongoDB
- **Logging**: Winston
- **Security**: Helmet, CORS, Rate Limiting

## 📚 Learning Outcomes

After using this platform, you will understand:
- How common cyber attacks work
- Attack signatures and patterns
- How firewalls detect malicious activity
- Prevention and mitigation strategies
- Best practices for web application security

## 🔒 Security Notes

This application itself is built with security best practices:
- Input validation on all endpoints
- Rate limiting to prevent abuse
- Secure headers with Helmet
- CORS configuration
- No actual vulnerabilities are created
- All simulations are isolated

## 🤝 Contributing

This is an educational project. Contributions are welcome to:
- Add more attack types
- Improve educational content
- Enhance visualizations
- Fix bugs

## 📄 License

MIT License - See LICENSE file for details

## 🌟 Acknowledgments

Created for educational purposes to promote cybersecurity awareness and ethical hacking practices.

## 📞 Support

For questions or issues, please open an issue on GitHub.

---

**Remember: Use this knowledge ethically and legally. Cybersecurity skills should be used to protect, not to harm.**

# NepalPay - Nepal Fintech App

A comprehensive digital finance platform for Nepal, supporting multiple digital wallets and instant lending services.

## Features

### 🏦 Multi-Wallet Support
- **eSewa** - Nepal's leading digital wallet
- **Khalti** - Popular payment gateway
- **IME Pay** - Bank-backed digital wallet
- **PrabhuPay** - Remittance-focused wallet
- Unified balance view across all wallets

### 💰 Instant Lending
- Loan amounts: NPR 1,000 to 50,000
- Flexible terms: 7 days to 90 days
- Competitive interest rates: 1.5% - 3.5% monthly
- Real-time eligibility scoring
- Quick approval process

### 🔒 Security Features
- KYC verification integration
- Bank-level security protocols
- Transaction monitoring
- Fraud detection

### 📱 User Experience
- Responsive design for mobile and desktop
- Intuitive navigation
- Real-time balance updates
- Transaction history
- Bill payment integration

## Technology Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nepal-fintech-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
nepal-fintech-app/
├── src/
│   ├── components/
│   │   └── Header.jsx          # Navigation header
│   ├── pages/
│   │   ├── Home.jsx           # Dashboard/home page
│   │   ├── Wallets.jsx        # Wallet management
│   │   ├── Loans.jsx          # Loan services
│   │   └── Profile.jsx        # User profile
│   ├── App.jsx                # Main app component
│   ├── main.jsx              # App entry point
│   └── index.css             # Global styles
├── public/
├── package.json
└── README.md
```

## Key Components

### Home Page
- Balance overview
- Quick actions (Send, Loan, Bills, Top-up)
- Recent transactions
- Feature highlights

### Wallets Page
- Multi-wallet balance view
- Send/receive functionality
- Bill payment options
- Wallet connection management

### Loans Page
- Interactive loan calculator
- Eligibility scoring
- Quick loan options
- Active loan tracking
- Application process

### Profile Page
- User information management
- Account statistics
- Notification preferences
- Security settings

## Regulatory Compliance

This app is designed with Nepal's financial regulations in mind:

- **Nepal Rastra Bank (NRB)** compliance
- **KYC/AML** integration ready
- **Credit Information Bureau (CIB)** compatibility
- **Payment Service Provider (PSP)** license requirements

## API Integration Points

The app is structured to integrate with:

- Digital wallet APIs (eSewa, Khalti, IME Pay, etc.)
- Banking APIs for loan disbursement
- Credit scoring services
- KYC verification services
- SMS/notification services

## Development Roadmap

### Phase 1 (Current)
- ✅ Basic UI/UX implementation
- ✅ Wallet management interface
- ✅ Loan calculator and application
- ✅ User profile management

### Phase 2 (Current)
- ✅ API integration with wallet providers
- ✅ Real-time transaction processing
- ✅ Enhanced security features
- ✅ Push notifications

### Phase 3 (Future)
- [ ] AI-powered credit scoring
- [ ] Advanced analytics dashboard
- [ ] Merchant payment solutions
- [ ] International remittance

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact the development team.

---

**Note**: This is a demo application. For production use, ensure proper API integrations, security audits, and regulatory compliance.
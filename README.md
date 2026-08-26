# e-Rumah: Reverse Mortgage Scheme Management System

**A digital platform to manage Malaysia's Reverse Mortgage Scheme for seniors (55+).**

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Getting Started](#getting-started)
6. [Property Value Estimator (ML Service)](#property-value-estimator-ml-service)

---

## Project Overview

**e-Rumah** helps elderly homeowners in Malaysia convert their home equity into monthly income or a lump sum plus monthly income, while continuing to live in their homes. The platform is built around the Cagamas SSB (Skim Saraan Bercagar) reverse mortgage scheme.

This system simplifies the application process for elderly applicants and their nominees, manages loan disbursement, monitors property and health compliance, and allows administrators and providers to manage applications digitally.

**Key Benefits:**

- Elderly-friendly interface with large buttons and audio instructions
- Nominee verification to prevent fraud
- Digital document management with automatic PDF compression
- Compliance reminders for taxes, insurance, health checks, and maintenance
- Centralized dashboard for administrators and scheme providers

---

## Features

### For Elderly Applicants & Nominees

- Guided onboarding and application assistance
- Eligibility auto-check and document submission
- Health monitoring and reminders
- AI-assisted property value estimation during the application flow

### Financial & Payout Module

- Loan offer generation and disbursement tracking
- Payout options: monthly income, lump sum, or a combination
- Loan statements and payment notifications

### Admin & Provider Module

- Application review, approve/reject workflow
- Compliance and property monitoring
- Centralized reporting dashboard
- Provider-facing views for scheme partners

### Support

- Customer support conversations and inquiry handling
- User support ticketing

---

## Technology Stack

- **Frontend:** React 19 + Vite
- **Backend & Database:** Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **Property Value Estimation:** Python, FastAPI, XGBoost (served as a separate microservice)
- **Testing:** Vitest + React Testing Library
- **Other integrations:** Google reCAPTCHA v3, Resend (transactional email)
- **IDE:** Visual Studio Code
- **Version Control:** Git + GitHub

---

## Project Structure

### `src/` Folder Organization

```
src/
├── client_controller/       - Client-side view controllers and components
│   ├── admin/               - Admin-specific views and components
│   ├── application/         - Application form components
│   ├── auth/                - Authentication components
│   ├── common/               - Reusable UI components (Button, Container, Toast, PDFViewer, appearance settings)
│   ├── customerSupport/     - Customer support view components
│   ├── eligibility/         - Eligibility check components
│   ├── health_report/       - Health reporting components
│   ├── landing/              - Landing page sections
│   ├── propertyCalculator/  - Property value estimator components
│   ├── provider/             - Provider-facing view components
│   ├── sessionController/   - Session and auth context (AuthContext)
│   ├── user/                 - User-specific components
│   ├── userSupport/          - User support components
│   └── ProtectedRoute.jsx   - Route guard for authenticated pages
│
├── controllers/              - Application controllers (business logic)
│   ├── AdminController.jsx
│   ├── AdminReportController.jsx
│   ├── ApplicationController.jsx
│   ├── CustomerSupportController.jsx
│   ├── HealthReportController.jsx
│   ├── LoanDisbursementController.jsx
│   ├── MaintainApplicationController.jsx
│   ├── PropertyCalculatorController.jsx
│   ├── ProviderController.jsx
│   ├── UserDashboardController.jsx
│   └── UserSupportController.jsx
│
├── data_access_controller/  - Database access layer
│   ├── connectionManager.js
│   ├── dataConverter.js
│   ├── modelController.js
│   ├── schema.sql           - Consolidated database schema
│   └── functions/            - Supabase Edge Functions (Deno)
│       ├── enquiry-form-confirmation-email/
│       ├── loan-disbursement-notifier/
│       ├── normal-functions/
│       ├── reminder-processor/
│       ├── revoke-share-proxy/
│       └── update-health-reports-runner/
│
├── external_service_interface/ - External API integrations
│   ├── APIController.js
│   └── dataConverter.js
│
├── models/                   - Data models
│   ├── Admin.js
│   ├── Application.js
│   ├── CustomerSupportContact.js
│   ├── EligibityRule.js
│   ├── HealthReport.js
│   ├── Inquiry.js
│   ├── Loan.js
│   ├── LoanDisbursement.js
│   ├── LoanOffer.js
│   ├── Nominee.js
│   ├── Notification.js
│   ├── Provider.js
│   ├── PropertyValuation.js
│   ├── SupportConversation.js
│   ├── User.js
│   └── UserSupport.js
│
├── services/                 - Business services
│   ├── appearanceService.js
│   ├── applicationPdfService.js
│   ├── applicationService.js
│   ├── authService.js
│   ├── corsProxyService.js
│   ├── emailService.js
│   ├── fileUploadService.js
│   └── settingsService.js
│
├── utils/                    - Helper utilities
│   ├── applicationValidation.js
│   ├── deriveUserBirthDate.js
│   ├── emailBlacklist.js
│   ├── enquiryFormValidation.js
│   ├── icParser.js
│   ├── klPostcodes.js
│   ├── malaysiaStates.js
│   ├── malaysianBanks.js
│   ├── pdfCompression.js
│   └── pdfConverter.js
│
├── views/                    - View components (presentation layer)
│   ├── AdminApplicationReviewView.jsx
│   ├── AdminReportView.jsx
│   ├── AdminView.jsx
│   ├── ApplicationFormView.jsx
│   ├── CustomerSupportView.jsx
│   ├── HealthMonitoringView.jsx
│   ├── LoanDisbursementView.jsx
│   ├── LoanStatementView.jsx
│   ├── MaintainApplicationView.jsx
│   ├── PropertyCalculatorView.jsx
│   ├── ProviderView.jsx
│   └── UserSupportView.jsx
│
├── layouts/                  - Page layouts (Header, Footer)
│   ├── Header.jsx
│   ├── Header.css
│   ├── Footer.jsx
│   └── Footer.css
│
├── assets/                   - Static assets (icons, images, database references)
│
├── config/                   - Configuration files
│   └── supabase.js           - Supabase client configuration
│
├── App.jsx                   - Main app component
├── App.css                   - Main app styles
├── main.jsx                  - Entry point
└── index.css                 - Global styles
```

### Architecture Overview

The project follows a **layered MVC architecture**:

- **Views** (`views/`): Pure presentation components
- **Controllers** (`controllers/`): Business logic and state management
- **Client Controllers** (`client_controller/`): Client-side UI components and view controllers
- **Models** (`models/`): Data models and schemas
- **Services** (`services/`): Reusable business services
- **Data Access** (`data_access_controller/`): Database operations and schema
- **External Services** (`external_service_interface/`): API integrations
- **Utils** (`utils/`): Helper functions and validators

This structure keeps code organized by feature, making it easy to find and update specific parts of the app.

---

## Getting Started

### Prerequisites

- Node.js >= 18.x
- npm (comes with Node.js)
- A Supabase project (free tier is enough for local development)
- Git
- Python 3.10+ (only needed if you plan to run the property value estimator service locally, see [below](#property-value-estimator-ml-service))

### 1. Clone the repository

This repository's `submission` branch is the version prepared for FYP evaluation. Clone it directly:

```bash
git clone -b submission https://github.com/Kangkai64/e-Rumah.git
cd e-Rumah
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root with the following keys:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SUPABASE_FUNCTION_URL=your_supabase_functions_url
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_v3_site_key
VITE_SUPABASE_RESEND_API_KEY=your_resend_api_key
VITE_PROPERTY_ESTIMATOR_API_URL=http://localhost:8000
```

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` come from your Supabase project's API settings.
- `VITE_SUPABASE_FUNCTION_URL` points to your project's Edge Functions base URL.
- `VITE_RECAPTCHA_SITE_KEY` comes from the Google reCAPTCHA v3 admin console, used on the About Us / enquiry form.
- `VITE_SUPABASE_RESEND_API_KEY` is used by the email service for transactional emails via Resend.
- `VITE_PROPERTY_ESTIMATOR_API_URL` should point at the FastAPI service described in [Property Value Estimator](#property-value-estimator-ml-service). Use `http://localhost:8000` for local development.

### 4. Set up the database

Run `src/data_access_controller/schema.sql` against your Supabase project's Postgres database (via the Supabase SQL editor, or `psql`) to create the required tables. Deploy the Edge Functions under `src/data_access_controller/functions/` with the Supabase CLI if you need the reminder, disbursement, and email-confirmation workflows.

### 5. Run the development server

```bash
npm run dev
```

This starts the Vite dev server (defaults to `http://localhost:5173`).

### Other useful scripts

```bash
npm run build     # Production build
npm run preview   # Preview the production build locally
npm run lint       # Run ESLint
```

### GitHub Pages deployment

For GitHub Pages project-site deployments, set `VITE_BASE_URL` to your repository path (for example `/your-repo-name/`) before building/deploying.

PowerShell:

```powershell
$env:VITE_BASE_URL = "/your-repo-name/"
npm run deploy
```

The build is configured to:

- Use `VITE_BASE_URL` for Vite asset URLs and router basename.
- Generate `dist/404.html` from `dist/index.html` so client-side routes can recover on GitHub Pages refresh/direct access.

---

## Property Value Estimator (ML Service)

The property value estimation feature used in the application flow is served by a separate Python/FastAPI microservice under `property_value_estimator/`. It is not started by `npm run dev` and needs to be run separately if you want the estimator to work locally.

```bash
cd property_value_estimator
pip install -r requirements.txt
uvicorn api:app --host 0.0.0.0 --port 8000 --reload
```

Once running, set `VITE_PROPERTY_ESTIMATOR_API_URL` in your `.env` to the service URL (`http://localhost:8000` by default) so the frontend can reach the `/estimate` endpoint.

See `property_value_estimator/README.md` for details on the model pipeline, retraining, and feature engineering.

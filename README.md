# Kashier Payment Gateway Demo

This is a Next.js fullstack application designed to test the **Kashier Payment Gateway** integration. It simulates a simple e-commerce checkout flow where a user can initiate a payment and view the Kashier payment page within an iframe.

## Features

- **Backend Integration**: a server-side service (`src/lib/kashier.ts`) to securely communicate with Kashier's API.
- **Frontend UI**: A clean, minimal interface to initiate payments.
- **Iframe Support**: Displays the payment session directly within the app.
- **HTTPS Support**: Ready for local HTTPS development (often required for payment gateways).

## Prerequisites

- Node.js (v18+ recommended)
- `pnpm` package manager
- Kashier Merchant Account (Test Mode) credentials:
  - Merchant ID
  - API Key
  - Secret Key

## Setup

1. **Clone/Navigate** to the project directory.

2. **Install Dependencies**:
   ```bash
   pnpm install
   ```

3. **Configure Environment Variables**:
   Copy the example environment file to `.env.local`:
   ```bash
   cp example.env .env.local
   # On Windows: copy .example.env .env.local
   ```
   Then open `.env.local` and fill in your Kashier credentials:
   ```env
   KASHIER_SECRET_KEY=your_secret_key_here
   KASHIER_API_KEY=your_api_key_here
   KASHIER_MERCHANT_ID=your_merchant_id_here
   ```

## API Usage & Examples

### Payment Initialization Request
The backend service calls the Kashier API with the following structure.

**Endpoint:** `POST https://test-api.kashier.io/v3/payment/sessions`

**Headers:**
- `Authorization`: Your **Secret Key** (Server-side only).
- `api-key`: Your **API Key**.
- `Content-Type`: `application/json`

![Header Keys Location](Docs/Images/Header-Keys.png)
*Find your Secret Key and API Key in the Kashier Dashboard under Integration > API Keys.*

**Request Body Example:**
```json
{
  "paymentType": "credit",
  "amount": "1.00",
  "currency": "EGP",
  "order": "ORD-123456", 
  "merchantRedirect": "https://example.com/redirect",
  "display": "en",
  "type": "one-time",
  "merchantId": "MID-XXXX-XXXX",
  "customer": {
      "email": "john@gmail.com",
      "reference": "123456"
  }
}
```

### Credentials Location
You need to set the `KASHIER_MERCHANT_ID` in your `.env.local`.

![Merchant ID Location](Docs/Images/MID.png)
*Find your Merchant ID (MID) in the Kashier Dashboard home or settings.*

## Constraints & Security

### Why Backend?
Strictly **Backend-to-API** communication is enforced for the Payment Gateway initiation.
1.  **Secret Key Protection**: The `Authorization` header requires your **Secret Key**. You must **NEVER** expose this key on the frontend (browser). If used in frontend code, anyone can see it and potentially abuse your account.
2.  **CORS**: Browsers will block direct requests from your frontend (`localhost:3000`) to Kashier's API due to Cross-Origin Resource Sharing (CORS) policies. The backend is not subject to these browser restrictions.

### Other Constraints
- **No Database**: This demo uses in-memory or static data. In a real app, you would save the `orderId` and transaction status in a database.
- **Test Mode**: This configuration is for the Kashier **Test** environment (`test-api.kashier.io`). For production, you would use the live URL and live keys.

## Running the Demo

### Standard (HTTP)
```bash
pnpm dev
```
Access at: `http://localhost:3000`

### Secure (HTTPS) - Recommended
Payment gateways often require (or strictly prefer) HTTPS. This project includes a script to run Next.js with a local self-signed certificate.
```bash
pnpm run dev:https
```
Access at: `https://localhost:3000`
*(Note: You may need to accept a security warning in your browser since it's a self-signed certificate.)*

## How to Use

1. Open the application in your browser.
2. Click the **"Pay Now"** button.
3. The app will contact Kashier, create a payment session, and load the payment page below.
4. Use Kashier's [Test Cards](https://developers.kashier.io/payment/testing) to simulate successful or failed payments.


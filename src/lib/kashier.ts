export interface KashierInitPaymentResponse {
  status: string;
  sessionUrl: string;
  [key: string]: any;
}

export async function initiatePaymentSession(): Promise<string> {
  const secretKey = process.env.KASHIER_SECRET_KEY;
  const apiKey = process.env.KASHIER_API_KEY;
  const merchantId = process.env.KASHIER_MERCHANT_ID;
  
  //in dev enviroment
  console.log("Kashier Configuration:", {
    secretKey: secretKey ? `Authorization:${secretKey}` : "Missing",
    apiKey: apiKey ? `${apiKey}` : "Missing",
    merchantId: merchantId ? merchantId : "Missing"
  });
  
  if (!secretKey || !apiKey || !merchantId) {
    throw new Error("Missing Kashier configuration");
  }

  // Generate a random order ID for testing
  const orderId = "ORD-" + Math.floor(Math.random() * 1000000);

  const payload = {
    paymentType: "credit",
    amount: "1.00",
    currency: "EGP",
    order: orderId,
    merchantRedirect: "https://example.com/redirect",
    display: "en",
    type: "one-time",
    iframeBackgroundColor: "#FFFFFF",
    merchantId: merchantId,
    retrieveSavedCard: true,
    expireAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour from now
    maxFailureAttempts: 3, 
    customer: {"email": "john@gmail.com ","reference": "65489463"}
  };

  console.log("Initiating Kashier Payment with payload:", JSON.stringify(payload, null, 2));

  const response = await fetch("https://test-api.kashier.io/v3/payment/sessions", {
    method: "POST",
    headers: {
      "Authorization":`${secretKey}`,
      "api-key": `${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Kashier API Error:", response.status, errorText);
    throw new Error(`Kashier API failed: ${response.status} ${errorText}`);
  }

  const data: KashierInitPaymentResponse = await response.json();
  console.log("Kashier API Response:", JSON.stringify(data, null, 2));

  if (!data.sessionUrl) {
    throw new Error("No sessionUrl returned from Kashier");
  }

  return data.sessionUrl;
}

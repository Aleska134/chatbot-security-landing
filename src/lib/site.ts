// The brand and every outside address in one place. The name is a placeholder
// until the company name is chosen: change it here and the whole site follows.
export const PRODUCT_NAME = "AI Chatbot Security";
export const CREATOR_NAME = "Aleska P. Braschi";
export const CREATOR_URL = "https://github.com/Aleska134";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://chatbot-security-landing.vercel.app").replace(/\/$/, "");
export const APP_URL = "https://automatedai-red-teaming-security-testing-platform.streamlit.app/";
// The dashboard reads ?start=: "demo" opens a demo shop at once, "signup" the
// sign-up form, so visitors never click twice for the same thing.
export const DEMO_URL = `${APP_URL}?start=demo`;
export const SIGNUP_URL = `${APP_URL}?start=signup`;
export const SOURCE_URL = "https://github.com/Aleska134/AutomatedAI-Red-Teaming-Security-Testing-Platform";
export const DASHBOARD_PRIVACY_URL = `${SOURCE_URL}/blob/main/docs/PRIVACY.md`;

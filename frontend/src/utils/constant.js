// API Configuration
export const BASE_API_URL = process.env.NODE_ENV === 'production' 
  ? "https://internhub-backend.vercel.app/api/v1"
  : "http://localhost:5001/api/v1";

export const USER_API_END_POINT = `${BASE_API_URL}/user`;
export const JOB_API_END_POINT = `${BASE_API_URL}/job`;
export const APPLICATION_API_END_POINT = `${BASE_API_URL}/application`;
export const COMPANY_API_END_POINT = `${BASE_API_URL}/company`;
export const RESUME_API_END_POINT = `${BASE_API_URL}/resume`;

// Brand
export const APP_NAME = "InternHub";
export const APP_TAGLINE = "AI-Powered Internship Platform for Students";

export const LIVE_BASE_URL = process.env.NEXT_PUBLIC_LIVE_BASE_URL || ''
// export const APPOINTMENT_SERVICE_BASE_URL = 'http://3.138.173.111/appointment';

// when running on server change BASE_URL to server domain
export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
export const UPLOAD_URL = process.env.NEXT_PUBLIC_UPLOAD_URL;
export const UPLOAD_PATH_URL = process.env.NEXT_PUBLIC_UPLOAD_PATH_URL;
export const RECAPTCHA_SITE_KEY: string = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

export const WALLET_ADDRESS = process.env.NEXT_PUBLIC_WALLET_ADDRESS;
export const MTHT_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_MTHT_CONTRACT_ADDRESS;
export const WALLET_SHARE_LINK = process.env.NEXT_PUBLIC_WALLET_SHARE_LINK;
export const SET_AMOUNT_LINK = process.env.NEXT_PUBLIC_SET_AMOUNT_LINK;

export const QR_CODE_URL = process.env.NEXT_PUBLIC_QR_CODE_URL;

export const NEXT_APP_BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'


import dotenv from 'dotenv';

dotenv.config();

const required = [
    'JWT_SECRET',
    'CLOUD_NAME',
    'API_KEY',
    'API_SECRET',
    'CLIENT_URL',
    'ADMIN_URL',
    'DB_PATH',
    'ADMIN_PASSWORD'
];

for (const key of required) {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
}

export const env = {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: Number(process.env.PORT) || 5000,

    isProduction: process.env.NODE_ENV === 'production',

    database: {
        path: process.env.DB_PATH
    },

    urls: {
        client: process.env.CLIENT_URL,
        admin: process.env.ADMIN_URL
    },

    jwt: {
        secret: process.env.JWT_SECRET,
        expires_in: process.env.JWT_EXPIRES_IN || '1h'
    },

    cloudinary: {
        cloudName: process.env.CLOUD_NAME,
        apiKey: process.env.API_KEY,
        apiSecret: process.env.API_SECRET
    },

    admin: {
        password: process.env.ADMIN_PASSWORD,
        name: process.env.ADMIN_NAME,
        phone: process.env.ADMIN_CONTACT
    }
};

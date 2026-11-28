// Génère un token JWT de test pour le header auth-user : npm run token -- <userId>
import jwt from 'jsonwebtoken';

process.loadEnvFile();
const userId = Number(process.argv[2] ?? 1);
console.log(jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1h' }));

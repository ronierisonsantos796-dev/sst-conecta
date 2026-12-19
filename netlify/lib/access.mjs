import { timingSafeEqual } from 'node:crypto';
export const roleEnv={'CEO':'SST_CODE_CEO','Profissional de SST':'SST_CODE_SST','RH':'SST_CODE_RH','Colaborador':'SST_CODE_COLAB'};
export function safeEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||!a||!b)return false;const A=Buffer.from(a),B=Buffer.from(b);return A.length===B.length&&timingSafeEqual(A,B)}
export function checkRole(role,code,env=process.env){const keys=Object.values(roleEnv).map(k=>env[k]);if(keys.some(k=>typeof k!=='string'||k.length<12)||new Set(keys).size!==keys.length)return false;const key=Object.hasOwn(roleEnv,role)?env[roleEnv[role]]:null;return safeEqual(key,code)}
export function codesConfigured(env=process.env){const keys=Object.values(roleEnv).map(k=>env[k]);return keys.every(k=>typeof k==='string'&&k.length>=12)&&new Set(keys).size===keys.length}

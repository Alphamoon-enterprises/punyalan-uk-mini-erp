import type {Role} from './types';
export type Permission='dashboard:read'|'sales:read'|'sales:write'|'finance:read'|'team:manage';
const matrix:Record<Role,Permission[]>={owner:['dashboard:read','sales:read','sales:write','finance:read','team:manage'],admin:['dashboard:read','sales:read','sales:write','finance:read','team:manage'],manager:['dashboard:read','sales:read','sales:write','finance:read'],staff:['dashboard:read','sales:read','sales:write'],viewer:['dashboard:read','sales:read']};
export const can=(role:Role,permission:Permission)=>matrix[role].includes(permission);

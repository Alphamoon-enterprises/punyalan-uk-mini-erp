export type Role='owner'|'admin'|'manager'|'staff'|'viewer';
export interface Tenant{id:string;name:string;currency:'GBP'}
export interface User{id:string;name:string;email:string;role:Role;tenantId:string}
export interface Invoice{id:string;number:string;customer:string;net:number;vatRate:number;status:'draft'|'sent'|'paid'|'overdue'}
export interface VatSummary{taxableNet:number;outputVat:number;inputVat:number}

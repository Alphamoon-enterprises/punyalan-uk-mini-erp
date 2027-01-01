export const gbp=(value:number)=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'}).format(value);
export const number=(value:number)=>new Intl.NumberFormat('en-GB').format(value);
export const date=(value:string|Date)=>new Intl.DateTimeFormat('en-GB',{dateStyle:'medium'}).format(new Date(value));
export const vatAmount=(net:number,rate=0.2)=>net*rate;

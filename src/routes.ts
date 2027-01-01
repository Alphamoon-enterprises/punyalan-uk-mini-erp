export type AppRoute='landing'|'auth'|'welcome'|'erp';
export function getRoute(pathname:string):AppRoute { if(pathname==='/auth'||pathname==='/login')return 'auth';if(pathname==='/welcome')return 'welcome';if(pathname.startsWith('/app'))return 'erp';return 'landing'; }

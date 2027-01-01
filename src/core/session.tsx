import {createContext,useContext,useMemo,useState,type ReactNode} from 'react';
import type {Role,User} from './types';
const demo:User={id:'user-001',name:'Arjun Nair',email:'arjun@example.com',role:'owner',tenantId:'punyalan-uk'};
const SessionContext=createContext<{user:User;setRole:(role:Role)=>void}|null>(null);
export function SessionProvider({children}:{children:ReactNode}){const [role,setRole]=useState<Role>(demo.role);const value=useMemo(()=>({user:{...demo,role},setRole}),[role]);return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>}
export function useSession(){const value=useContext(SessionContext);if(!value)throw new Error('useSession must be used within SessionProvider');return value}

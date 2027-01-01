import type {ReactNode} from 'react';import {can,type Permission} from '../core/permissions';import {useSession} from '../core/session';
export function RoleGuard({permission,children,fallback=null}:{permission:Permission;children:ReactNode;fallback?:ReactNode}){const {user}=useSession();return can(user.role,permission)?<>{children}</>:<>{fallback}</>}

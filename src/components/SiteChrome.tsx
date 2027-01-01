import type {ReactNode} from 'react';import {BrandLogo} from './BrandLogo';
export function SiteChrome({children}:{children:ReactNode}){return <><header className="page" style={{paddingBlock:20}}><BrandLogo/></header>{children}</>}

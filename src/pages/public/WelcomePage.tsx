import {SiteChrome} from '../../components/SiteChrome';
export function WelcomePage({onNavigate}:{onNavigate:(path:string)=>void}){return <SiteChrome><main className="page page-section"><div className="card"><p className="eyebrow">Welcome</p><h1>Your workspace is ready.</h1><button className="button" onClick={()=>onNavigate('/app')}>Open workspace</button></div></main></SiteChrome>}

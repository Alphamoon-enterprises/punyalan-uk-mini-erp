import { useEffect, useState } from 'react';
import { PublicLandingPage } from './pages/PublicLandingPage';
import { InviteWelcomePage } from './pages/InviteWelcomePage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { KeshuSettingsPage } from './pages/KeshuSettingsPage';

type Route = '/' | '/login' | '/welcome' | '/app' | '/design-system' | '/keshu-settings' | '/404';
function resolveRoute(pathname:string):Route {
 const clean=pathname==='/'?'/':pathname.replace(/\/+$/,'');
 if(clean==='/')return '/'; if(clean==='/login')return '/login'; if(clean==='/welcome')return '/welcome'; if(clean==='/app')return '/app'; if(clean==='/design-system')return '/design-system'; if(clean==='/keshu-settings')return '/keshu-settings'; return '/404';
}
export function App(){
 const [route,setRoute]=useState<Route>(()=>resolveRoute(window.location.pathname));
 useEffect(()=>{const pop=()=>setRoute(resolveRoute(window.location.pathname));window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[]);
 const navigate=(target:'/'|'/login'|'/welcome'|'/app'|'/design-system'|'/keshu-settings')=>{if(window.location.pathname!==target)window.history.pushState({},'',target);setRoute(resolveRoute(target));};
 const params=new URLSearchParams(window.location.search);
 if(route==='/')return <PublicLandingPage onGetStarted={()=>navigate('/welcome')} onSignIn={()=>navigate('/login')} onOpenInviteDemo={()=>navigate('/welcome')}/>;
 if(route==='/welcome')return <InviteWelcomePage invitedName={params.get('name')||'there'} invitedEmail={params.get('email')||'your invited email'} workspaceName={params.get('workspace')||'Punyalan Workspace'} onBackToSignIn={()=>navigate('/login')} onCompleteOnboarding={(payload)=>{console.info('Onboarding details ready for backend integration',payload);}}/>;
 if(route==='/design-system')return <DesignSystemPage onNavigate={navigate}/>;
 if(route==='/keshu-settings')return <KeshuSettingsPage currentRole="super_admin" onNavigate={navigate}/ >;
 if(route==='/app')return <DashboardPage locale="EN" onToggleLocale={()=>{}} onNavigate={navigate}/>;
 if(route==='/404')return <NotFoundPage onNavigate={navigate}/>;
 return <LoginPage onNavigate={navigate} onGoogleContinue={()=>{console.log('Google authentication is not connected yet');}} onBiometricSignIn={()=>{console.log('Biometric authentication is not connected yet');}}/>;
}
export default App;

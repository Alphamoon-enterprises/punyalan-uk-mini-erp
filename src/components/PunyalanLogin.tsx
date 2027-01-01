import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Fingerprint } from 'lucide-react';
import './PunyalanLogin.css';

interface ShowcaseSlide {
  id: string; tag: string; author: string; role: string; avatar: string; imageUrl: string;
}
const SLIDES: ShowcaseSlide[] = [
  { id:'punyalan-core', tag:'Selected Works', author:'Punyalan. ERP', role:'Smart · Simple · Seamless', avatar:'P.', imageUrl:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80' },
  { id:'punyalan-sync', tag:'Cloudflare Edge', author:'Edge Ledger', role:'Instant Sync & Auth', avatar:'E', imageUrl:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80' },
];
export interface PunyalanLoginProps {
  onGoogleContinue?: (rememberMe:boolean)=>void;
  onEmailLogin?: (payload:{email:string;password:string;rememberMe:boolean})=>void;
  onBiometricSignIn?: ()=>void; onForgotPassword?: ()=>void; onSignUp?: ()=>void;
}
export const PunyalanLogin:React.FC<PunyalanLoginProps> = ({onGoogleContinue,onEmailLogin,onBiometricSignIn,onForgotPassword,onSignUp}) => {
  const [slideIndex,setSlideIndex]=useState(0), [email,setEmail]=useState(''), [password,setPassword]=useState('');
  const [rememberMe,setRememberMe]=useState(false), [locale,setLocale]=useState<'EN'|'ML'>('EN');
  const slide=SLIDES[slideIndex];
  const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();onEmailLogin?.({email,password,rememberMe});};
  return <div className="pnl-root">
    <aside className="pnl-showcase" aria-label="Punyalan showcase">
      <div className="pnl-showcase-bg" style={{backgroundImage:`url(${slide.imageUrl})`}}/><div className="pnl-showcase-scrim"/>
      <div className="pnl-showcase-top"><span className="pnl-tag">{slide.tag}</span><div className="pnl-top-actions">
        <button type="button" className="pnl-ghost-btn" onClick={onSignUp}>Sign Up</button><button type="button" className="pnl-outline-pill" onClick={()=>onGoogleContinue?.(rememberMe)}>Join Us</button>
      </div></div>
      <div className="pnl-showcase-bottom"><div className="pnl-author"><div className="pnl-avatar" aria-hidden="true">{slide.avatar}</div><div><div className="pnl-author-name">{slide.author}</div><div className="pnl-author-role">{slide.role}</div></div></div>
        <div className="pnl-nav"><button type="button" onClick={()=>setSlideIndex(p=>(p-1+SLIDES.length)%SLIDES.length)} aria-label="Previous slide"><ArrowLeft size={14}/></button><button type="button" onClick={()=>setSlideIndex(p=>(p+1)%SLIDES.length)} aria-label="Next slide"><ArrowRight size={14}/></button></div>
      </div>
    </aside>
    <main className="pnl-auth"><header className="pnl-auth-top"><div className="pnl-brand"><span className="pnl-logo-mark" aria-hidden="true">P.</span><span className="pnl-brand-text">PUNYALAN</span></div>
      <button type="button" className="pnl-locale-pill" onClick={()=>setLocale(p=>p==='EN'?'ML':'EN')}><span>{locale}</span><ChevronDown size={13}/></button></header>
      <form className="pnl-form" onSubmit={handleSubmit}><h1 className="pnl-heading">Smart. Simple. Seamless.</h1><p className="pnl-subheading">Made by a mallu for a Laddu<span className="pnl-laddu" aria-hidden="true"/>!</p>
        <input type="email" className="pnl-input" placeholder="Email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/>
        <input type="password" className="pnl-input" placeholder="Password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/>
        <div className="pnl-row-between"><label className="pnl-remember"><input type="checkbox" checked={rememberMe} onChange={e=>setRememberMe(e.target.checked)}/><span>Remember me</span></label><button type="button" className="pnl-link-accent" onClick={onForgotPassword}>Trouble sign in ?</button></div>
        <div className="pnl-divider"><span>or</span></div><button type="button" className="pnl-google-btn" onClick={()=>onGoogleContinue?.(rememberMe)}><span>Continue with Google</span><span className="pnl-g" aria-hidden="true">G</span></button>
        <button type="submit" className="pnl-submit-btn">Continue</button><div className="pnl-bio-row"><button type="button" className="pnl-bio-btn" onClick={onBiometricSignIn} aria-label="Sign in with biometrics"><Fingerprint size={18}/><span>Biometric sign in</span></button></div>
        <p className="pnl-footer-copy">New to Punyalan? <button type="button" className="pnl-inline-link" onClick={onSignUp}>Sign up</button></p>
      </form>
    </main>
  </div>;
};
export default PunyalanLogin;

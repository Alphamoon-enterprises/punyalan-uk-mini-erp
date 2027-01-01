import { PunyalanLogin } from './components/PunyalanLogin';

export function App() {
  return (
    <PunyalanLogin
      onGoogleContinue={(rememberMe) => {
        console.log('Continue with Google', { rememberMe });
      }}
      onBiometricSignIn={() => {
        console.log('Biometric sign-in');
      }}
      onTroubleSignIn={() => {
        console.log('Trouble sign in');
      }}
    />
  );
}

export default App;

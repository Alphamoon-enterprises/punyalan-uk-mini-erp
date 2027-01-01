import { PunyalanLogin } from './components/PunyalanLogin';

export function App() {
  return (
    <PunyalanLogin
      onGoogleContinue={(rememberMe) => {
        console.log('Google sign-in', { rememberMe });
      }}
      onEmailLogin={({ email, rememberMe }) => {
        console.log('Email sign-in', { email, rememberMe });
      }}
      onBiometricSignIn={() => {
        console.log('Biometric sign-in');
      }}
      onForgotPassword={() => {
        console.log('Trouble sign in');
      }}
      onSignUp={() => {
        console.log('Sign up');
      }}
    />
  );
}

export default App;

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../utils/firebase";
import React from 'react';

function App() {

  const googleLogin = async () => {
    try {
      // Changed signInwithPopup -> signInWithPopup
      const data = await signInWithPopup(auth, googleProvider); 
      console.log(data);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className='w-screen h-screen bg-black flex items-center justify-center'>
      <button className='w-50 h-24 bg-amber-400' onClick={googleLogin}>
        continue with google
      </button>
    </div>
  );
}

export default App; 
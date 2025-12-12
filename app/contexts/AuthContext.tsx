'use client'

import { createContext, useState, useEffect } from 'react';
import { getSession } from '@/app/actions/auth-acts';

export type CustomizationProps = {
    user: any,
    checkUserLoggedIn : () => Promise<boolean>;
};

const initialState: CustomizationProps = {
    user: null,
    checkUserLoggedIn : async () => { return false }
}; 

export const AuthContext = createContext(initialState);

export function AuthProvider({ children } : {
    children: React.ReactNode;
  }) {
    const [user, setUser] = useState(null)

    useEffect(() => {
      checkUserLoggedIn();
    }, []);
    
    const checkUserLoggedIn = async () => {
        const session = await getSession();
        // console.log('AuthContext:user', user);
        setUser(session as any)
        return !!session;
    }

    return (
        <AuthContext.Provider value={{ user, checkUserLoggedIn }}>
            {children}
        </AuthContext.Provider>
    );
}
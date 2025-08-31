import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Language } from '@/contexts/LanguageContext';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  userRole: 'user' | 'admin' | null;
  userLanguage: Language | null;
  loading: boolean;
  signUp: (email: string, password: string, languagePreference?: Language) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  updateUserLanguage: (language: Language) => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [userRole, setUserRole] = useState<'user' | 'admin' | null>(null);
  const [userLanguage, setUserLanguage] = useState<Language | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchUserRole = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('Error fetching user role:', error);
        return null;
      }

      return data?.role || null;
    } catch (error) {
      console.error('Error fetching user role:', error);
      return null;
    }
  };

  const fetchUserLanguage = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('language_preference')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('Error fetching user language:', error);
        return 'en' as Language;
      }

      return (data?.language_preference || 'en') as Language;
    } catch (error) {
      console.error('Error fetching user language:', error);
      return 'en' as Language;
    }
  };

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          // Defer role and language fetching to prevent auth deadlock
          setTimeout(async () => {
            const [role, language] = await Promise.all([
              fetchUserRole(session.user.id),
              fetchUserLanguage(session.user.id)
            ]);
            setUserRole(role);
            setUserLanguage(language);
          }, 0);
        } else {
          setUserRole(null);
          setUserLanguage(null);
        }
        
        setLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        setTimeout(async () => {
          const [role, language] = await Promise.all([
            fetchUserRole(session.user.id),
            fetchUserLanguage(session.user.id)
          ]);
          setUserRole(role);
          setUserLanguage(language);
        }, 0);
      }
      
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, languagePreference: Language = 'en') => {
    try {
      const redirectUrl = `${window.location.origin}/`;
      
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            language_preference: languagePreference
          }
        }
      });

      if (error) {
        toast({
          title: "Sign up failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Check your email",
          description: "We've sent you a confirmation link.",
        });
      }

      return { error };
    } catch (error: any) {
      toast({
        title: "Sign up failed",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        toast({
          title: "Sign in failed",
          description: error.message,
          variant: "destructive",
        });
      }

      return { error };
    } catch (error: any) {
      toast({
        title: "Sign in failed",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error signing out",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const updateUserLanguage = async (language: Language) => {
    if (!user) {
      return { error: new Error('No user logged in') };
    }

    try {
      const { error } = await supabase.rpc('update_user_language', {
        user_uuid: user.id,
        new_language: language
      });

      if (error) {
        toast({
          title: "Failed to update language",
          description: error.message,
          variant: "destructive",
        });
        return { error };
      }

      // Update local state
      setUserLanguage(language);
      
      toast({
        title: "Language updated",
        description: "Your language preference has been saved.",
      });

      return { error: null };
    } catch (error: any) {
      toast({
        title: "Failed to update language",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  const value = {
    user,
    session,
    userRole,
    userLanguage,
    loading,
    signUp,
    signIn,
    signOut,
    updateUserLanguage,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
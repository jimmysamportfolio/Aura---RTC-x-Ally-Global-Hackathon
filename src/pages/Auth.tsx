import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import { Loader2 } from 'lucide-react';

const Auth = () => {
  const { user, loading, signUp, signIn } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  
  // Sign In Form State
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  
  // Sign Up Form State
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signUpLanguage, setSignUpLanguage] = useState<Language>('en');

  // Redirect if already authenticated
  if (!loading && user) {
    return <Navigate to="/app" replace />;
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInEmail || !signInPassword) return;
    
    setIsLoading(true);
    await signIn(signInEmail, signInPassword);
    setIsLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpEmail || !signUpPassword || !confirmPassword) return;
    
    if (signUpPassword !== confirmPassword) {
      return;
    }
    
    setIsLoading(true);
    await signUp(signUpEmail, signUpPassword, signUpLanguage);
    setIsLoading(false);
  };

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    setSignUpLanguage(newLanguage);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-surface p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">{t('welcome.title')}</h1>
          <p className="text-muted-foreground">{t('welcome.subtitle')}</p>
        </div>

        <Card className="shadow-lg border-border">
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">{t('signin.tab')}</TabsTrigger>
              <TabsTrigger value="signup">{t('signup.tab')}</TabsTrigger>
            </TabsList>
            
            <TabsContent value="signin">
              <CardHeader>
                <CardTitle>{t('signin.title')}</CardTitle>
                <CardDescription>
                  {t('signin.subtitle')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">{t('email.label')}</Label>
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder={t('email.placeholder')}
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signin-password">{t('password.label')}</Label>
                    <Input
                      id="signin-password"
                      type="password"
                      placeholder={t('password.placeholder')}
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading || !signInEmail || !signInPassword}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {t('loading')}...
                      </>
                    ) : (
                      t('signin.button')
                    )}
                  </Button>
                </form>
              </CardContent>
            </TabsContent>
            
            <TabsContent value="signup">
              <CardHeader>
                <CardTitle>{t('signup.title')}</CardTitle>
                <CardDescription>
                  {t('signup.subtitle')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">{t('email.label')}</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder={t('email.placeholder')}
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">{t('password.label')}</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder={t('password.placeholder')}
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">{t('confirmPassword.label')}</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder={t('confirmPassword.placeholder')}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                  
                  {/* Language Preference Field */}
                  <div className="space-y-2">
                    <Label htmlFor="signup-language">{t('language.label')}</Label>
                    <p className="text-xs text-muted-foreground">{t('language.help')}</p>
                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        type="button"
                        variant={signUpLanguage === 'en' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleLanguageChange('en')}
                        className="flex items-center gap-2"
                      >
                        <span>🇺🇸</span>
                        <span className="hidden sm:inline">{t('language.english')}</span>
                      </Button>
                      <Button
                        type="button"
                        variant={signUpLanguage === 'km' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleLanguageChange('km')}
                        className="flex items-center gap-2"
                      >
                        <span>🇰🇭</span>
                        <span className="hidden sm:inline">{t('language.khmer')}</span>
                      </Button>
                      <Button
                        type="button"
                        variant={signUpLanguage === 'ne' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleLanguageChange('ne')}
                        className="flex items-center gap-2"
                      >
                        <span>🇳🇵</span>
                        <span className="hidden sm:inline">{t('language.nepali')}</span>
                      </Button>
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading || !signUpEmail || !signUpPassword || !confirmPassword || signUpPassword !== confirmPassword}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {t('loading')}...
                      </>
                    ) : (
                      t('signup.button')
                    )}
                  </Button>
                  {signUpPassword !== confirmPassword && confirmPassword && (
                    <p className="text-sm text-destructive">Passwords do not match</p>
                  )}
                </form>
              </CardContent>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
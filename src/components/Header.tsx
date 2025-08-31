import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, LogOut, Crown } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  onBackToPortal?: () => void;
}

const Header = ({ onBackToPortal }: HeaderProps) => {
  const { signOut, user, userRole } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className="bg-surface-elevated border-b border-border px-4 py-3 sm:px-6">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        <div className="flex items-center space-x-3">
          {onBackToPortal && (
            <Button variant="ghost" size="icon" onClick={onBackToPortal}>
              <ArrowLeft size={20} />
            </Button>
          )}
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">W</span>
          </div>
          <h1 className="text-xl font-bold text-foreground">Whitney Demo</h1>
        </div>
        <div className="flex items-center gap-4">
          {userRole === 'admin' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/admin')}
              className="flex items-center gap-2"
            >
              <Crown className="w-4 h-4" />
              Admin
            </Button>
          )}
          <div className="text-sm text-muted-foreground text-right">
            <div>{user?.email}</div>
            <div className="text-xs">{userRole === 'admin' ? 'Admin' : 'User'}</div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
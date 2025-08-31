import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  onBackToPortal?: () => void;
}

const Header = ({ onBackToPortal }: HeaderProps) => {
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
            <span className="text-primary-foreground font-bold text-lg">A</span>
          </div>
          <h1 className="text-xl font-bold text-foreground">Aura</h1>
        </div>
        <div className="text-sm text-muted-foreground">
          {new Date().toLocaleDateString()}
        </div>
      </div>
    </header>
  );
};

export default Header;
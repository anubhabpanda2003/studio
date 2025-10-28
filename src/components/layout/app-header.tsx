import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Loader2 } from 'lucide-react';
import { Logo } from '@/components/icons';

interface AppHeaderProps {
  onRun: () => void;
  isLoading: boolean;
}

const AppHeader: React.FC<AppHeaderProps> = ({ onRun, isLoading }) => {
  return (
    <header className="flex items-center justify-between h-16 px-4 md:px-6 border-b bg-card">
      <div className="flex items-center gap-3">
        <Logo className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold font-headline tracking-tight text-primary">
          JavaVis
        </h1>
      </div>
      <Button onClick={onRun} disabled={isLoading} size="sm">
        {isLoading ? (
          <Loader2 className="animate-spin" />
        ) : (
          <Play />
        )}
        <span className="ml-2">Run</span>
      </Button>
    </header>
  );
};

export default AppHeader;

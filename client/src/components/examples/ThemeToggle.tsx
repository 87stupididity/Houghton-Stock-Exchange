import { ThemeToggle } from '../ThemeToggle';
import { ThemeProvider } from '@/contexts/ThemeContext';

export default function ThemeToggleExample() {
  return (
    <ThemeProvider>
      <div className="flex items-center gap-4 p-4">
        <span>Theme & Layout Settings:</span>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}
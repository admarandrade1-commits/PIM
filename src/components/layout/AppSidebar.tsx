import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  Upload,
  Settings,
  ChevronLeft,
  ChevronRight,
  Database,
  Brain,
  Sparkles,
  Radio,
  Ghost,
  Layers,
  GitMerge,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface NavItem {
  title: string;
  url: string;
  icon: React.ElementType;
}

interface NavSection {
  label?: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    items: [
      { title: 'Catálogo', url: '/', icon: LayoutGrid },
    ],
  },
  {
    label: 'Inteligencia',
    items: [
      { title: 'Productos Zombi', url: '/inteligencia/zombis', icon: Ghost },
    ],
  },
  {
    label: 'Contenidos',
    items: [
      { title: 'Normalización', url: '/contenidos/normalizacion', icon: GitMerge },
      { title: 'Bundles', url: '/contenidos/bundles', icon: Layers },
    ],
  },
  {
    label: 'Canales',
    items: [
      { title: 'Reglas de Bloqueo', url: '/canales/reglas', icon: ShieldCheck },
    ],
  },
  {
    items: [
      { title: 'Importador', url: '/importador', icon: Upload },
      { title: 'Configuración', url: '/configuracion', icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  return (
    <>
      <div className={cn('transition-all duration-300', isCollapsed ? 'w-16' : 'w-56')}/>
      <aside
        className={cn(
          'flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 fixed',
          isCollapsed ? 'w-16' : 'w-56'
        )}
      >
        {/* Logo */}
        <div className={cn(
          'flex items-center h-14 px-4 border-b border-sidebar-border',
          isCollapsed ? 'justify-center' : 'gap-3'
        )}>
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary">
            <Database className="w-4 h-4 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <span className="font-semibold text-sidebar-foreground">PIM Pro</span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-2 px-2 space-y-1 overflow-y-auto">
          {navSections.map((section, sIdx) => (
            <div key={sIdx}>
              {section.label && !isCollapsed && (
                <div className="px-3 py-1.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mt-2">
                  {section.label}
                </div>
              )}
              {section.label && isCollapsed && (
                <div className="border-t border-sidebar-border my-2" />
              )}
              {section.items.map((item) => {
                const isActive = location.pathname === item.url ||
                  (item.url !== '/' && location.pathname.startsWith(item.url));
                const Icon = item.icon;

                const linkContent = (
                  <NavLink
                    key={item.url}
                    to={item.url}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-sidebar-accent text-sidebar-primary'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {!isCollapsed && <span>{item.title}</span>}
                  </NavLink>
                );

                if (isCollapsed) {
                  return (
                    <Tooltip key={item.url} delayDuration={0}>
                      <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                      <TooltipContent side="right" className="font-medium">
                        {item.title}
                      </TooltipContent>
                    </Tooltip>
                  );
                }

                return <div key={item.url}>{linkContent}</div>;
              })}
            </div>
          ))}
        </nav>

        {/* Collapse Toggle */}
        <div className="p-2 border-t border-sidebar-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={cn(
              'w-full justify-center text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
              !isCollapsed && 'justify-start px-3'
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4 mr-2" />
                <span>Colapsar</span>
              </>
            )}
          </Button>
        </div>
      </aside>
    </>
  );
}

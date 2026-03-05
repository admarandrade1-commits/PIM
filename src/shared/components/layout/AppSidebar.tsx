import { useLocation, NavLink } from 'react-router-dom';
import {
  LayoutGrid,
  Upload,
  Settings,
  Database,
  Ghost,
  Layers,
  GitMerge,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from '@/shared/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/shared/components/ui/tooltip';
import { cn } from '@/shared/utils/utils';

interface NavItem {
  title: string;
  url: string;
  icon: React.ElementType;
}

const mainNav: NavItem[] = [
  { title: 'Productos Zombi', url: '/inteligencia/zombis',     icon: Ghost      },
  { title: 'Normalización',   url: '/contenidos/normalizacion', icon: GitMerge   },
  { title: 'Bundles',         url: '/contenidos/bundles',      icon: Layers     },
];

const bottomNav: NavItem[] = [
  { title: 'Importador',    url: '/importador',   icon: Upload   },
  { title: 'Configuración', url: '/configuracion', icon: Settings },
];

function NavItemLink({ item }: { item: NavItem }) {
  const location = useLocation();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  const active =
    location.pathname === item.url ||
    (item.url !== '/' && location.pathname.startsWith(item.url));

  const button = (
    <SidebarMenuButton
      asChild
      className={cn(
        active
          ? 'bg-brand-primary text-white hover:bg-brand-primary hover:text-white shadow-md shadow-blue-100'
          : 'text-brand-text-main hover:bg-brand-sky hover:text-brand-primary'
      )}
    >
      <NavLink to={item.url}>
        <item.icon className="w-4 h-4 shrink-0" />
        <span className="text-sm">{item.title}</span>
      </NavLink>
    </SidebarMenuButton>
  );

  if (collapsed) {
    return (
      <SidebarMenuItem>
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>{button}</TooltipTrigger>
          <TooltipContent side="right" className="bg-brand-navy text-white text-xs px-2 py-1 rounded border-0">
            {item.title}
          </TooltipContent>
        </Tooltip>
      </SidebarMenuItem>
    );
  }

  return <SidebarMenuItem>{button}</SidebarMenuItem>;
}

function CollapseButton() {
  const { state, toggleSidebar } = useSidebar();
  const collapsed = state === 'collapsed';

  return (
    <button
      onClick={toggleSidebar}
      className={cn(
        'rounded-xl hover:bg-brand-sky flex items-center gap-3 text-brand-text-muted hover:text-brand-primary transition-colors',
        collapsed ? 'w-10 h-10 justify-center mx-auto' : 'w-full px-3 py-2'
      )}
    >
      {collapsed
        ? <ChevronsRight className="w-4 h-4 shrink-0" />
        : <><ChevronsLeft className="w-4 h-4 shrink-0" /><span className="text-sm font-medium">Colapsar</span></>
      }
    </button>
  );
}

function UserSection() {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  if (collapsed) {
    return (
      <button className="w-10 h-10 rounded-xl hover:bg-brand-sky flex items-center justify-center text-brand-text-muted hover:text-brand-primary transition-colors mx-auto">
        <LogOut className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3 px-2 py-1">
      <div className="w-9 h-9 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm">
        A
      </div>
      <div className="overflow-hidden flex-1">
        <p className="text-sm font-semibold text-brand-navy truncate">Admin</p>
        <p className="text-xs text-brand-text-main truncate">Manager</p>
      </div>
      <button className="text-brand-text-muted hover:text-brand-primary transition-colors shrink-0">
        <LogOut className="w-4 h-4" />
      </button>
    </div>
  );
}

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  return (
    <Sidebar collapsible="icon" className="glass-sidebar border-r-0">
      <SidebarHeader className={cn('py-4', collapsed ? 'items-center' : '')}>
        <div className={cn('flex items-center shrink-0', collapsed ? 'justify-center' : 'gap-3 px-2')}>
          <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200 shrink-0">
            <Database className="w-5 h-5" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight text-brand-navy whitespace-nowrap">PIM Pro</span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <NavItemLink item={{ title: 'Catálogo', url: '/catalog', icon: LayoutGrid }} />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => <NavItemLink key={item.url} item={item} />)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {bottomNav.map((item) => <NavItemLink key={item.url} item={item} />)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="pb-4 gap-2">
        <CollapseButton />
        <SidebarSeparator />
        <UserSection />
      </SidebarFooter>
    </Sidebar>
  );
}

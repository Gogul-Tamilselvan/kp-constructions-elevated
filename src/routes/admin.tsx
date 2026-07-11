import { createFileRoute, Outlet, Link, useRouter, redirect } from '@tanstack/react-router';
import { Settings, Image, MapPin, Building2, BookOpen, MessageSquare, LogOut } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

export const Route = createFileRoute('/admin')({
  component: AdminLayout,
  beforeLoad: async () => {
    // Only check auth on the client side since localStorage is not available during SSR
    if (typeof window !== 'undefined') {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        throw redirect({ to: '/login' });
      }
    }
  }
});

function AdminLayout() {
  const router = useRouter();

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: Settings },
    { name: 'Enquiries', path: '/admin/enquiries', icon: MessageSquare },
    { name: 'Projects', path: '/admin/projects', icon: Building2 },
    { name: 'Gallery', path: '/admin/gallery', icon: Image },
    { name: 'Location Pages', path: '/admin/locations', icon: MapPin },
    { name: 'Blogs', path: '/admin/blogs', icon: BookOpen },
    { name: 'SEO Settings', path: '/admin/seo', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Sidebar */}
      <aside className="w-64 border-r border-line bg-paper-2 flex flex-col">
        <div className="p-6">
          <Link to="/" className="text-xl font-display font-bold">
            KP Admin
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-ink/70 hover:bg-white hover:text-ink transition-colors active:bg-white active:text-ink"
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-line">
          <button 
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors"
            onClick={async () => {
              // Basic logout for future
              await supabase.auth.signOut();
              router.navigate({ to: '/' });
            }}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

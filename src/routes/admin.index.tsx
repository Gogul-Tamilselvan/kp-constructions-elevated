import { createFileRoute } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, Image as ImageIcon, MapPin, MessageSquare } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const Route = createFileRoute('/admin/')({
  component: AdminDashboard,
});

function AdminDashboard() {
  const { data: statsData, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const [
        { count: projectsCount },
        { count: galleryCount },
        { count: locationsCount },
        { count: inquiriesCount },
      ] = await Promise.all([
        supabase.from('projects').select('*', { count: 'exact', head: true }),
        supabase.from('gallery').select('*', { count: 'exact', head: true }),
        supabase.from('location_pages').select('*', { count: 'exact', head: true }),
        supabase.from('inquiries').select('*', { count: 'exact', head: true }),
      ]);

      return {
        projects: projectsCount || 0,
        gallery: galleryCount || 0,
        locations: locationsCount || 0,
        inquiries: inquiriesCount || 0,
      };
    },
  });

  const stats = [
    { name: 'Total Projects', value: statsData?.projects, icon: Building2 },
    { name: 'Gallery Images', value: statsData?.gallery, icon: ImageIcon },
    { name: 'Location Pages', value: statsData?.locations, icon: MapPin },
    { name: 'New Enquiries', value: statsData?.inquiries, icon: MessageSquare },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-ink">Dashboard</h1>
        <p className="text-muted-ink mt-2">Welcome to the KP Constructions Admin Panel.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-ink">
                {stat.name}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-ink" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="h-9 w-16 bg-line animate-pulse rounded"></div>
              ) : (
                <div className="text-3xl font-bold font-display">{stat.value}</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

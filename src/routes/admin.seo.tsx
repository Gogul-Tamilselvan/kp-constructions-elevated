import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export const Route = createFileRoute('/admin/seo')({
  component: AdminSEO,
});

function AdminSEO() {
  const { data: seoSettings, isLoading } = useQuery({
    queryKey: ['admin-seo'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('seo_settings')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) return [];
      return data || [];
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-ink">Global SEO Settings</h1>
          <p className="text-muted-ink mt-2">Manage meta tags and SEO for core pages.</p>
        </div>
        <Button>Add Page SEO</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Page SEO Config</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Route Path</TableHead>
                <TableHead>Meta Title</TableHead>
                <TableHead>Meta Description</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {seoSettings?.map((seo) => (
                <TableRow key={seo.id}>
                  <TableCell className="font-medium">{seo.page_route}</TableCell>
                  <TableCell className="truncate max-w-[200px]">{seo.meta_title}</TableCell>
                  <TableCell className="truncate max-w-xs">{seo.meta_description}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="destructive" size="sm">Delete</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {seoSettings?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-ink">
                    No SEO settings found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

import { createFileRoute } from '@tanstack/react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export const Route = createFileRoute('/admin/enquiries')({
  component: AdminEnquiries,
});

function AdminEnquiries() {
  const queryClient = useQueryClient();

  const { data: enquiries, isLoading } = useQuery({
    queryKey: ['admin-enquiries'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string, status: string }) => {
      const { error } = await supabase
        .from('inquiries')
        .update({ status })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-enquiries'] });
    }
  });

  if (isLoading) return <div>Loading enquiries...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-ink">Enquiries</h1>
        <p className="text-muted-ink mt-2">Manage customer leads and messages from the website.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enquiries?.map((enquiry) => (
                <TableRow key={enquiry.id}>
                  <TableCell className="whitespace-nowrap">
                    {format(new Date(enquiry.created_at), 'MMM d, yyyy')}
                  </TableCell>
                  <TableCell className="font-medium">{enquiry.name}</TableCell>
                  <TableCell>
                    <div className="text-sm">{enquiry.email}</div>
                    <div className="text-sm text-muted-ink">{enquiry.phone}</div>
                  </TableCell>
                  <TableCell>{enquiry.service}</TableCell>
                  <TableCell className="max-w-xs truncate" title={enquiry.message}>
                    {enquiry.message}
                  </TableCell>
                  <TableCell>
                    <Badge variant={enquiry.status === 'new' ? 'default' : 'secondary'}>
                      {enquiry.status || 'new'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <select
                      className="border border-line rounded px-2 py-1 text-sm bg-transparent"
                      value={enquiry.status || 'new'}
                      onChange={(e) => updateStatusMutation.mutate({ id: enquiry.id, status: e.target.value })}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </TableCell>
                </TableRow>
              ))}
              {enquiries?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-ink">
                    No enquiries found.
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

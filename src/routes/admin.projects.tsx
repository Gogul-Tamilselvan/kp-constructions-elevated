import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export const Route = createFileRoute('/admin/projects')({
  component: AdminProjects,
});

function AdminProjects() {
  const queryClient = useQueryClient();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const { data: projects, isLoading } = useQuery({
    queryKey: ['admin-projects'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching projects:', error);
        return [];
      }
      return data || [];
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
    }
  });

  const addMutation = useMutation({
    mutationFn: async (payload: { newProject: any, imageFile: File | null }) => {
      let image_url = payload.newProject.image_url;
      
      if (payload.imageFile) {
        const fileExt = payload.imageFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('project-images')
          .upload(fileName, payload.imageFile);
          
        if (uploadError) throw uploadError;
        
        const { data: { publicUrl } } = supabase.storage
          .from('project-images')
          .getPublicUrl(fileName);
          
        image_url = publicUrl;
      }
      
      const projectToInsert = { ...payload.newProject, image_url };
      const { error } = await supabase.from('projects').insert([projectToInsert]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
      setIsAddOpen(false);
    }
  });

  if (isLoading) return <div>Loading projects...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-ink">Projects</h1>
          <p className="text-muted-ink mt-2">Manage ongoing and completed projects.</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>Add Project</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Project</DialogTitle>
            </DialogHeader>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const status = formData.get('status') as string;
                
                const imageFile = formData.get('image') as File;
                
                const newProject = {
                  title: formData.get('title'),
                  location: formData.get('location'),
                  area: formData.get('area'),
                  type: formData.get('type'),
                  status: status,
                  image_url: null,
                  progress: status === 'ongoing' ? parseInt(formData.get('progress') as string) : 0,
                  year: status === 'completed' ? formData.get('year') : null,
                };
                addMutation.mutate({
                  newProject,
                  imageFile: imageFile && imageFile.size > 0 ? imageFile : null
                });
              }}
              className="space-y-4 mt-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input id="title" name="title" required placeholder="e.g., Industrial Building" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input id="location" name="location" required placeholder="e.g., Trichy" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Type *</Label>
                  <select 
                    id="type" 
                    name="type" 
                    required 
                    className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="Industrial">Industrial</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Residential">Residential</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Specialty">Specialty</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="area">Area</Label>
                  <Input id="area" name="area" placeholder="e.g., 150,000 sqft or 5 Acre" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status *</Label>
                  <select 
                    id="status" 
                    name="status" 
                    required
                    className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    onChange={(e) => {
                      const prog = document.getElementById('progress-container');
                      const yr = document.getElementById('year-container');
                      if(e.target.value === 'ongoing') {
                        prog?.classList.remove('hidden');
                        yr?.classList.add('hidden');
                      } else {
                        prog?.classList.add('hidden');
                        yr?.classList.remove('hidden');
                      }
                    }}
                  >
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div id="progress-container" className="space-y-2">
                  <Label htmlFor="progress">Progress % (Ongoing)</Label>
                  <Input id="progress" name="progress" type="number" min="0" max="100" defaultValue="0" />
                </div>
                <div id="year-container" className="space-y-2 hidden">
                  <Label htmlFor="year">Completion Year (Completed)</Label>
                  <Input id="year" name="year" placeholder="e.g., 2024" />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="image">Project Image</Label>
                  <Input id="image" name="image" type="file" accept="image/*" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                <Button type="submit" disabled={addMutation.isPending}>
                  {addMutation.isPending ? 'Saving...' : 'Save Project'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects?.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.title}</TableCell>
                  <TableCell>{project.location}</TableCell>
                  <TableCell>{project.type}</TableCell>
                  <TableCell className="capitalize">
                    {project.status} 
                    {project.status === 'ongoing' ? ` (${project.progress}%)` : ` (${project.year})`}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => {
                          if(confirm('Are you sure you want to delete this project?')) {
                            deleteMutation.mutate(project.id);
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {projects?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-ink">
                    No projects found.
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

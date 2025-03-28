
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Folder, Plus, Loader2, FolderEdit, Trash2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface FolderSidebarProps {
  userId?: string;
}

const FolderSidebar: React.FC<FolderSidebarProps> = ({ userId }) => {
  const [newFolderName, setNewFolderName] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: folders, isLoading } = useQuery({
    queryKey: ['folders', userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('folders')
        .select('*')
        .order('name');
      if (error) throw error;
      return data;
    },
    enabled: !!userId
  });

  const createFolder = useMutation({
    mutationFn: async (name: string) => {
      const { error } = await supabase
        .from('folders')
        .insert([{ name, user_id: userId }]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['folders'] });
      setNewFolderName('');
      toast({
        title: "Folder created",
        description: "Your new folder has been created successfully."
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create folder. Please try again.",
        variant: "destructive"
      });
    }
  });

  const deleteFolder = useMutation({
    mutationFn: async (folderId: string) => {
      const { error } = await supabase
        .from('folders')
        .delete()
        .eq('id', folderId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['folders'] });
      toast({
        title: "Folder deleted",
        description: "The folder has been deleted successfully."
      });
    }
  });

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFolderName.trim()) {
      createFolder.mutate(newFolderName.trim());
    }
  };

  if (!userId) return null;

  return (
    <div className="border rounded-lg p-4 space-y-4">
      <form onSubmit={handleCreateFolder} className="flex gap-2">
        <Input
          value={newFolderName}
          onChange={(e) => setNewFolderName(e.target.value)}
          placeholder="New folder name"
          className="flex-1"
        />
        <Button type="submit" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </form>

      {isLoading ? (
        <div className="flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : (
        <ul className="space-y-2">
          <li className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
            <Folder className="h-4 w-4" />
            <span className="flex-1">All Documents</span>
          </li>
          {folders?.map((folder) => (
            <li 
              key={folder.id}
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
            >
              <Folder className="h-4 w-4" />
              <span className="flex-1">{folder.name}</span>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => deleteFolder.mutate(folder.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FolderSidebar;

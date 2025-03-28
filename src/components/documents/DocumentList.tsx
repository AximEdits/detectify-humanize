
import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { FileText, Trash2, Copy, Eye, FolderInput } from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from 'date-fns';

interface DocumentListProps {
  userId?: string;
}

interface Document {
  id: string;
  title: string;
  content: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  humanized_content: string | null;
  folder_id: string | null;
  ai_score: number;
  character_count: number | null;
  folders?: {
    name: string;
  };
}

interface SubscriptionTier {
  tier: string;
  max_documents: number | null;
  max_characters_per_document: number | null;
}

const DocumentList: React.FC<DocumentListProps> = ({ userId }) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: documents, isLoading } = useQuery({
    queryKey: ['documents', userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('documents')
        .select(`
          *,
          folders (
            name
          )
        `)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data as Document[];
    },
    enabled: !!userId
  });

  const { data: subscriptionLimits } = useQuery({
    queryKey: ['subscription-limits', userId],
    queryFn: async () => {
      // First get user's subscription tier
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('subscription_tier')
        .eq('id', userId)
        .single();
      
      if (userError) throw userError;
      
      // Then get the limits for that tier
      const { data: limits, error: limitsError } = await supabase
        .from('subscription_limits')
        .select('tier, max_documents, max_characters_per_document')
        .eq('tier', userData.subscription_tier)
        .single();
      
      if (limitsError) throw limitsError;
      
      return limits as SubscriptionTier;
    },
    enabled: !!userId
  });

  const deleteDocument = useMutation({
    mutationFn: async (documentId: string) => {
      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', documentId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
      toast({
        title: "Document deleted",
        description: "The document has been deleted successfully."
      });
    }
  });

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied to clipboard",
        description: "The document content has been copied to your clipboard."
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard. Please try again.",
        variant: "destructive"
      });
    }
  };

  const isDocumentLimitReached = () => {
    if (!documents || !subscriptionLimits) return false;
    if (subscriptionLimits.max_documents === null) return false;
    return documents.length >= subscriptionLimits.max_documents;
  };

  if (!userId) return null;

  return (
    <div className="border rounded-lg">
      {subscriptionLimits && (
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-medium">
                Documents: {documents?.length || 0} / {subscriptionLimits.max_documents === null || subscriptionLimits.max_documents >= 9999999 ? "Unlimited" : subscriptionLimits.max_documents}
              </h3>
              <p className="text-sm text-muted-foreground">
                Character limit per document: {subscriptionLimits.max_characters_per_document === null || subscriptionLimits.max_characters_per_document >= 9999999 ? "Unlimited" : subscriptionLimits.max_characters_per_document.toLocaleString()}
              </p>
            </div>
            {isDocumentLimitReached() && (
              <Button 
                variant="outline"
                className="text-sm" 
                onClick={() => window.location.href = '/pricing'}
              >
                Upgrade plan
              </Button>
            )}
          </div>
        </div>
      )}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Folder</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>AI Score</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents?.map((doc) => (
            <TableRow key={doc.id}>
              <TableCell className="font-medium">{doc.title}</TableCell>
              <TableCell>{doc.folders?.name || 'No folder'}</TableCell>
              <TableCell>
                {formatDistanceToNow(new Date(doc.created_at), { addSuffix: true })}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-12 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${
                        doc.ai_score >= 80 ? 'bg-red-500' :
                        doc.ai_score >= 50 ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${doc.ai_score}%` }}
                    />
                  </div>
                  <span className="text-sm">{doc.ai_score}%</span>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" size="icon" onClick={() => copyToClipboard(doc.content)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <FolderInput className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => deleteDocument.mutate(doc.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default DocumentList;

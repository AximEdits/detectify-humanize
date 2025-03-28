
import React from 'react';
import { useAuth } from "@/contexts/AuthContext";
import DocumentList from "@/components/documents/DocumentList";
import FolderSidebar from "@/components/documents/FolderSidebar";
import { Loader2 } from "lucide-react";

const Documents = () => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-authormark-blue-700" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Documents</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <FolderSidebar userId={user?.id} />
        </div>
        <div className="lg:col-span-3">
          <DocumentList userId={user?.id} />
        </div>
      </div>
    </div>
  );
};

export default Documents;

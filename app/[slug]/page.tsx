import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import DownloadClient from './DownloadClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DownloadPage({ params }: PageProps) {
  const { slug } = await params;

  // Fetch file metadata from database
  const { data: fileData, error } = await supabase
    .from('files')
    .select('*')
    .eq('id', slug)
    .single();

  // Check if file exists
  if (error || !fileData) {
    notFound();
  }

  // Check if file has expired
  const expiresAt = new Date(fileData.expires_at);
  const now = new Date();
  
  if (expiresAt < now) {
    notFound();
  }

  return <DownloadClient fileData={fileData} />;
}

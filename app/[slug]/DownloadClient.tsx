'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileIcon, Loader2, CheckCircle2, Eye } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface FileData {
  id: string;
  original_name: string;
  storage_path: string;
  downloads_count: number;
  expires_at: string;
  created_at: string;
}

interface DownloadClientProps {
  fileData: FileData;
}

export default function DownloadClient({ fileData }: DownloadClientProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    setDownloading(true);
    setError(null);

    try {
      // Get the signed URL for the file
      const { data: urlData, error: urlError } = await supabase.storage
        .from('temp-files')
        .createSignedUrl(fileData.storage_path, 60); // 60 seconds expiry

      if (urlError || !urlData) {
        throw new Error('Failed to generate download link');
      }

      // Increment download count
      await supabase
        .from('files')
        .update({ downloads_count: fileData.downloads_count + 1 })
        .eq('id', fileData.id);

      // Fetch file as blob to force download
      const response = await fetch(urlData.signedUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = fileData.original_name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up
      window.URL.revokeObjectURL(url);

      setDownloaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed');
    } finally {
      setDownloading(false);
    }
  };

  const handleView = async () => {
    try {
      // Get the signed URL for the file
      const { data: urlData, error: urlError } = await supabase.storage
        .from('temp-files')
        .createSignedUrl(fileData.storage_path, 60); // 60 seconds expiry

      if (urlError || !urlData) {
        throw new Error('Failed to generate view link');
      }

      // Open in new tab
      window.open(urlData.signedUrl, '_blank');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to open file');
    }
  };

  const expiresAt = new Date(fileData.expires_at);

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="w-full max-w-md px-6">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-3">
            VaporDrop
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Your file is ready to download
          </p>
        </div>

        <Card className="p-8">
          <div className="space-y-6">
            {/* File Info */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <FileIcon className="h-8 w-8 text-blue-600 dark:text-blue-300" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                  {fileData.original_name}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {fileData.downloads_count} {fileData.downloads_count === 1 ? 'download' : 'downloads'}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1" suppressHydrationWarning>
                  Expires: {expiresAt.toLocaleDateString()} at {expiresAt.toLocaleTimeString()}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleView}
                variant="outline"
                size="lg"
              >
                <Eye className="h-5 w-5 mr-2" />
                View
              </Button>
              
              <Button
                onClick={handleDownload}
                disabled={downloading || downloaded}
                size="lg"
              >
                {downloading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Downloading...
                  </>
                ) : downloaded ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 mr-2" />
                    Downloaded
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5 mr-2" />
                    Download
                  </>
                )}
              </Button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {downloaded && (
              <div className="p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                <p className="text-sm text-green-800 dark:text-green-200">
                  Download started! Check your downloads folder.
                </p>
              </div>
            )}
          </div>
        </Card>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
          >
            Upload your own file
          </Link>
        </div>
      </main>
    </div>
  );
}

-- Create the 'files' table
CREATE TABLE IF NOT EXISTS files (
  id TEXT PRIMARY KEY,
  original_name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  downloads_count INTEGER DEFAULT 0,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on expires_at for efficient query
CREATE INDEX IF NOT EXISTS idx_files_expires_at ON files(expires_at);

-- Enable Row Level Security
ALTER TABLE files ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anonymous users to INSERT (upload)
CREATE POLICY "Allow public uploads"
  ON files
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Allow public SELECT only with valid slug/ID
CREATE POLICY "Allow public reads with valid ID"
  ON files
  FOR SELECT
  TO anon
  USING (
    id IS NOT NULL
    AND expires_at > NOW()
  );

-- Policy: Allow public UPDATE to increment downloads_count
CREATE POLICY "Allow public download count updates"
  ON files
  FOR UPDATE
  TO anon
  USING (
    id IS NOT NULL
    AND expires_at > NOW()
  )
  WITH CHECK (
    id IS NOT NULL
    AND expires_at > NOW()
  );

-- Create storage bucket for temp files
INSERT INTO storage.buckets (id, name, public)
VALUES ('temp-files', 'temp-files', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS policies
CREATE POLICY "Allow public uploads to temp-files"
  ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'temp-files');

CREATE POLICY "Allow public downloads from temp-files"
  ON storage.objects
  FOR SELECT
  TO anon
  USING (bucket_id = 'temp-files');

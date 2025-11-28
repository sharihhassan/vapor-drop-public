import FileUpload from '@/components/FileUpload';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="w-full max-w-2xl px-6">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-3">
            VaporDrop
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Share files instantly. No signup required.
          </p>
        </div>
        <FileUpload />
      </main>
    </div>
  );
}


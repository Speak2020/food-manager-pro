import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { downloadMarkdownAsPdf } from '@/lib/markdownToPdf';

export default function DownloadPdfButton({
  markdown,
  title,
  subtitle,
  fileName,
  label = 'Download PDF',
  variant = 'default',
  className = ''
}) {
  const [busy, setBusy] = useState(false);

  const handleDownload = () => {
    setBusy(true);
    try {
      downloadMarkdownAsPdf(markdown, { title, subtitle, fileName });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={busy}
      variant={variant}
      className={`border-2 border-black font-bold shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${className}`}
    >
      {busy ? (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      ) : (
        <Download className="w-4 h-4 mr-2" />
      )}
      {busy ? 'Preparing...' : label}
    </Button>
  );
}
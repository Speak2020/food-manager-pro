import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import { jsPDF } from 'npm:jspdf@4.0.0';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { module_title, score } = await req.json();

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    // Certificate background
    doc.setFillColor(250, 250, 250);
    doc.rect(0, 0, 297, 210, 'F');

    // Border
    doc.setLineWidth(2);
    doc.setDrawColor(46, 8, 84);
    doc.rect(10, 10, 277, 190);

    // Header
    doc.setFontSize(40);
    doc.setFont('helvetica', 'bold');
    doc.text('Certificate of Completion', 148.5, 40, { align: 'center' });

    // Subtitle
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text('This certifies that', 148.5, 60, { align: 'center' });

    // Name
    doc.setFontSize(32);
    doc.setFont('helvetica', 'bold');
    doc.text(user.full_name || 'Student', 148.5, 80, { align: 'center' });

    // Achievement text
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text('has successfully completed the training module', 148.5, 100, { align: 'center' });

    // Module title
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text(module_title, 148.5, 120, { align: 'center' });

    // Score
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text(`with a score of ${score}%`, 148.5, 135, { align: 'center' });

    // Date
    const date = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    doc.setFontSize(12);
    doc.text(`Date: ${date}`, 148.5, 155, { align: 'center' });

    // Footer
    doc.setFontSize(10);
    doc.text('Food Manager Pro - Speak Life Learning Academy', 148.5, 180, { align: 'center' });

    const pdfBytes = doc.output('arraybuffer');

    return new Response(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${module_title.replace(/\s+/g, '-')}-Certificate.pdf"`
      }
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';
import { jsPDF } from 'npm:jspdf@2.5.1';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log(`Generating certificate for ${user.email}`);

    // Verify completion
    const studyProgress = await base44.entities.StudyProgress.filter({
      created_by: user.email
    });

    const totalLessons = 15; // 3 lessons per week x 5 weeks
    const completedLessons = studyProgress.filter(p => p.completed).length;

    if (completedLessons < totalLessons) {
      return Response.json({ 
        error: 'Certificate not available yet', 
        message: `Complete all ${totalLessons} lessons to earn your certificate. You have ${completedLessons}/${totalLessons} done.`,
        completed: completedLessons,
        total: totalLessons
      }, { status: 400 });
    }

    // Generate certificate ID
    const certificateId = `SERVSAFE-${Date.now()}-${user.email.substring(0, 5).toUpperCase()}`;
    const completionDate = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    // Create PDF
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();

    // Border
    doc.setDrawColor(91, 33, 182); // Purple
    doc.setLineWidth(3);
    doc.rect(10, 10, width - 20, height - 20);
    
    doc.setLineWidth(1);
    doc.rect(15, 15, width - 30, height - 30);

    // Title
    doc.setFontSize(40);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(91, 33, 182);
    doc.text('Certificate of Completion', width / 2, 40, { align: 'center' });

    // Subtitle
    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    doc.text('ServSafe Manager Training Program', width / 2, 52, { align: 'center' });

    // Presented to
    doc.setFontSize(14);
    doc.setTextColor(60, 60, 60);
    doc.text('This certifies that', width / 2, 75, { align: 'center' });

    // Name
    doc.setFontSize(32);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text(user.full_name || 'Certificate Holder', width / 2, 90, { align: 'center' });

    // Line under name
    doc.setDrawColor(91, 33, 182);
    doc.setLineWidth(0.5);
    doc.line(width / 2 - 60, 93, width / 2 + 60, 93);

    // Achievement text
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    doc.text('has successfully completed the comprehensive', width / 2, 105, { align: 'center' });
    doc.text('ServSafe Manager Food Safety Training Program', width / 2, 112, { align: 'center' });
    doc.text('demonstrating mastery of all five core modules:', width / 2, 119, { align: 'center' });

    // Modules
    doc.setFontSize(10);
    const modules = [
      '✓ Foundations & The "Why" of Food Safety',
      '✓ Personal Hygiene & The Safe Food Handler',
      '✓ Flow of Food: Purchasing to Storage',
      '✓ Flow of Food: Preparation to Service',
      '✓ Operations, Sanitation, & Pest Management'
    ];

    let yPos = 130;
    modules.forEach(module => {
      doc.text(module, width / 2, yPos, { align: 'center' });
      yPos += 6;
    });

    // Date
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Date of Completion:', 40, height - 35);
    doc.setFont('helvetica', 'normal');
    doc.text(completionDate, 40, height - 28);

    // Certificate ID
    doc.setFont('helvetica', 'bold');
    doc.text('Certificate ID:', width - 90, height - 35);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(certificateId, width - 90, height - 28);

    // QR Code (verification URL)
    const verificationUrl = `https://servsafe.base44.app/verify?id=${certificateId}`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(verificationUrl)}`;
    
    // Add QR code text
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text('Scan to verify', width / 2 - 10, height - 20, { align: 'center' });

    // Logo text
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(91, 33, 182);
    doc.text('ServSafe Manager', width / 2, height - 40, { align: 'center' });
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    doc.text('Speak Life Learning Academy', width / 2, height - 34, { align: 'center' });

    // Note about QR code
    doc.setFontSize(7);
    doc.setTextColor(100, 100, 100);
    doc.text(`Verify at: ${verificationUrl}`, width / 2, height - 15, { align: 'center' });

    // Generate PDF
    const pdfBytes = doc.output('arraybuffer');

    console.log(`Certificate generated successfully for ${user.email}`);

    return new Response(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename=ServSafe-Certificate-${user.full_name?.replace(/\s+/g, '-') || 'User'}.pdf`
      }
    });

  } catch (error) {
    console.error('Error generating certificate:', error);
    return Response.json({ 
      error: error.message 
    }, { status: 500 });
  }
});
import { jsPDF } from 'npm:jspdf@2.5.1';
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { formType } = await req.json();

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Helper functions
    const drawHeader = (title, subtitle) => {
      doc.setFillColor(91, 33, 182);
      doc.rect(0, 0, pageWidth, 30, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.setFont(undefined, 'bold');
      doc.text(title, pageWidth / 2, 15, { align: 'center' });
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      doc.text(subtitle, pageWidth / 2, 23, { align: 'center' });
      doc.setTextColor(0, 0, 0);
    };

    const drawTable = (startY, headers, rows) => {
      const colWidth = (pageWidth - 30) / headers.length;
      let y = startY;
      
      // Headers
      doc.setFillColor(240, 240, 240);
      doc.rect(15, y, pageWidth - 30, 8, 'F');
      doc.setFont(undefined, 'bold');
      doc.setFontSize(9);
      headers.forEach((header, i) => {
        doc.text(header, 15 + (i * colWidth) + 2, y + 5);
      });
      
      // Rows
      doc.setFont(undefined, 'normal');
      y += 8;
      rows.forEach((row) => {
        doc.rect(15, y, pageWidth - 30, 8);
        y += 8;
      });
      
      return y;
    };

    switch (formType) {
      case 'cooler-temp':
        drawHeader('Cooler Temperature Log', 'Refrigerator Monitoring - Must be 41°F or lower');
        
        doc.setFontSize(10);
        doc.text('Facility Name: ________________________', 15, 40);
        doc.text('Month/Year: ________________________', 120, 40);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Instructions:', 15, 50);
        doc.setFont(undefined, 'normal');
        doc.text('• Check and record temperatures at least twice daily (AM & PM)', 15, 55);
        doc.text('• Take corrective action if temperature exceeds 41°F', 15, 60);
        doc.text('• Document any corrective actions taken in the notes section', 15, 65);
        
        const headers = ['Date', 'Time (AM)', 'Temp °F', 'Initials', 'Time (PM)', 'Temp °F', 'Initials', 'Notes/Action'];
        const startY = 75;
        doc.setFontSize(8);
        
        // Draw table headers
        doc.setFillColor(91, 33, 182);
        doc.setTextColor(255, 255, 255);
        doc.rect(15, startY, pageWidth - 30, 8, 'F');
        doc.setFont(undefined, 'bold');
        doc.text('Date', 18, startY + 5);
        doc.text('AM Time', 38, startY + 5);
        doc.text('Temp', 60, startY + 5);
        doc.text('Init', 75, startY + 5);
        doc.text('PM Time', 90, startY + 5);
        doc.text('Temp', 112, startY + 5);
        doc.text('Init', 127, startY + 5);
        doc.text('Corrective Action / Notes', 145, startY + 5);
        
        // Draw 31 rows for days of month
        doc.setTextColor(0, 0, 0);
        let y = startY + 8;
        for (let i = 1; i <= 31; i++) {
          doc.setFont(undefined, 'normal');
          doc.text(String(i), 20, y + 5);
          doc.rect(15, y, 20, 7); // Date
          doc.rect(35, y, 22, 7); // AM Time
          doc.rect(57, y, 15, 7); // AM Temp
          doc.rect(72, y, 15, 7); // AM Init
          doc.rect(87, y, 22, 7); // PM Time
          doc.rect(109, y, 15, 7); // PM Temp
          doc.rect(124, y, 15, 7); // PM Init
          doc.rect(139, y, pageWidth - 154, 7); // Notes
          y += 7;
          
          if (y > pageHeight - 20 && i < 31) {
            doc.addPage();
            y = 20;
          }
        }
        
        // Footer
        doc.setFontSize(8);
        doc.setFont(undefined, 'italic');
        doc.text('Manager Signature: _________________________  Date: _____________', 15, pageHeight - 10);
        break;

      case 'freezer-temp':
        drawHeader('Freezer Temperature Log', 'Frozen Storage Monitoring - Must be 0°F or lower');
        
        doc.setFontSize(10);
        doc.text('Facility Name: ________________________', 15, 40);
        doc.text('Month/Year: ________________________', 120, 40);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Instructions:', 15, 50);
        doc.setFont(undefined, 'normal');
        doc.text('• Check and record temperatures daily', 15, 55);
        doc.text('• Take corrective action if temperature exceeds 0°F', 15, 60);
        doc.text('• Document any power outages or equipment issues', 15, 65);
        
        doc.setFontSize(8);
        doc.setFillColor(59, 130, 246);
        doc.setTextColor(255, 255, 255);
        doc.rect(15, 75, pageWidth - 30, 8, 'F');
        doc.setFont(undefined, 'bold');
        doc.text('Date', 20, 80);
        doc.text('Time', 45, 80);
        doc.text('Temperature °F', 70, 80);
        doc.text('Initials', 110, 80);
        doc.text('Corrective Action / Notes', 140, 80);
        
        doc.setTextColor(0, 0, 0);
        y = 83;
        for (let i = 1; i <= 31; i++) {
          doc.setFont(undefined, 'normal');
          doc.text(String(i), 22, y + 5);
          doc.rect(15, y, 25, 7);
          doc.rect(40, y, 25, 7);
          doc.rect(65, y, 40, 7);
          doc.rect(105, y, 25, 7);
          doc.rect(130, y, pageWidth - 145, 7);
          y += 7;
          
          if (y > pageHeight - 20 && i < 31) {
            doc.addPage();
            y = 20;
          }
        }
        
        doc.setFontSize(8);
        doc.setFont(undefined, 'italic');
        doc.text('Manager Signature: _________________________  Date: _____________', 15, pageHeight - 10);
        break;

      case 'pest-control':
        drawHeader('Pest Control Log', 'IPM (Integrated Pest Management) Service Records');
        
        doc.setFontSize(10);
        doc.text('Facility Name: ________________________________', 15, 40);
        doc.text('Year: ____________', 150, 40);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('PCO Information:', 15, 50);
        doc.setFont(undefined, 'normal');
        doc.text('Company Name: _________________________________', 15, 55);
        doc.text('License #: _______________  Contact: ___________________', 15, 60);
        
        doc.setFontSize(8);
        doc.setFillColor(249, 115, 22);
        doc.setTextColor(255, 255, 255);
        doc.rect(15, 70, pageWidth - 30, 8, 'F');
        doc.setFont(undefined, 'bold');
        doc.text('Date', 18, 75);
        doc.text('Technician', 40, 75);
        doc.text('Areas Inspected', 75, 75);
        doc.text('Findings', 115, 75);
        doc.text('Treatment Applied', 145, 75);
        doc.text('Follow-up', 175, 75);
        
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'normal');
        y = 78;
        for (let i = 0; i < 12; i++) {
          doc.rect(15, y, 22, 12);
          doc.rect(37, y, 35, 12);
          doc.rect(72, y, 38, 12);
          doc.rect(110, y, 32, 12);
          doc.rect(142, y, 30, 12);
          doc.rect(172, y, pageWidth - 187, 12);
          y += 12;
        }
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Common Pest Sightings:', 15, y + 5);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(8);
        doc.text('Rodents: ☐  Flies: ☐  Cockroaches: ☐  Ants: ☐  Other: _________________', 15, y + 10);
        
        doc.setFontSize(8);
        doc.setFont(undefined, 'italic');
        doc.text('Manager Signature: _________________________  Date: _____________', 15, pageHeight - 10);
        break;

      case 'equipment-maintenance':
        drawHeader('Equipment Maintenance Log', 'Service & Repair Records');
        
        doc.setFontSize(10);
        doc.text('Facility Name: ________________________________', 15, 40);
        doc.text('Year: ____________', 150, 40);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Instructions:', 15, 50);
        doc.setFont(undefined, 'normal');
        doc.text('• Record all equipment service, repairs, and calibrations', 15, 55);
        doc.text('• Keep warranty information and service contracts on file', 15, 60);
        doc.text('• Schedule preventive maintenance per manufacturer guidelines', 15, 65);
        
        doc.setFontSize(8);
        doc.setFillColor(75, 85, 99);
        doc.setTextColor(255, 255, 255);
        doc.rect(15, 75, pageWidth - 30, 8, 'F');
        doc.setFont(undefined, 'bold');
        doc.text('Date', 18, 80);
        doc.text('Equipment', 38, 80);
        doc.text('Service Type', 70, 80);
        doc.text('Technician/Company', 100, 80);
        doc.text('Work Performed', 140, 80);
        doc.text('Cost', 175, 80);
        
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'normal');
        y = 83;
        for (let i = 0; i < 20; i++) {
          doc.rect(15, y, 20, 10);
          doc.rect(35, y, 32, 10);
          doc.rect(67, y, 30, 10);
          doc.rect(97, y, 37, 10);
          doc.rect(134, y, 38, 10);
          doc.rect(172, y, pageWidth - 187, 10);
          y += 10;
          
          if (y > pageHeight - 25) {
            doc.addPage();
            y = 20;
          }
        }
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Equipment List:', 15, pageHeight - 20);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(7);
        doc.text('Ovens, Ranges, Grills, Fryers, Refrigerators, Freezers, Dishwashers, Ice Machines, Exhaust Hoods', 15, pageHeight - 16);
        
        doc.setFontSize(8);
        doc.setFont(undefined, 'italic');
        doc.text('Manager Signature: _________________________  Date: _____________', 15, pageHeight - 10);
        break;

      case 'fire-suppression':
        drawHeader('Fire Suppression System Log', 'Kitchen Hood & Ansul System Inspection Records');
        
        doc.setFontSize(10);
        doc.text('Facility Name: ________________________________', 15, 40);
        doc.text('System Type: _______________', 130, 40);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Service Company:', 15, 50);
        doc.setFont(undefined, 'normal');
        doc.text('Company Name: _________________________________', 15, 55);
        doc.text('License #: _______________  Contact: ___________________', 15, 60);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('NFPA Standards:', 15, 68);
        doc.setFont(undefined, 'normal');
        doc.text('• Semi-annual inspections required (every 6 months)', 15, 73);
        doc.text('• Document all testing, maintenance, and repairs', 15, 78);
        doc.text('• Keep service tags current and visible', 15, 83);
        
        doc.setFontSize(8);
        doc.setFillColor(239, 68, 68);
        doc.setTextColor(255, 255, 255);
        doc.rect(15, 90, pageWidth - 30, 8, 'F');
        doc.setFont(undefined, 'bold');
        doc.text('Date', 18, 95);
        doc.text('Inspector', 40, 95);
        doc.text('Inspection Type', 70, 95);
        doc.text('Results', 105, 95);
        doc.text('Deficiencies Found', 135, 95);
        doc.text('Repairs Made', 168, 95);
        
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'normal');
        y = 98;
        for (let i = 0; i < 12; i++) {
          doc.rect(15, y, 22, 12);
          doc.rect(37, y, 30, 12);
          doc.rect(67, y, 35, 12);
          doc.rect(102, y, 30, 12);
          doc.rect(132, y, 33, 12);
          doc.rect(165, y, pageWidth - 180, 12);
          y += 12;
        }
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Fire Extinguisher Checks:', 15, y + 5);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(8);
        doc.text('Monthly visual inspection: ☐  Annual professional service: ☐', 15, y + 10);
        
        doc.setFontSize(8);
        doc.setFont(undefined, 'italic');
        doc.text('Manager Signature: _________________________  Date: _____________', 15, pageHeight - 10);
        break;

      case 'employee-illness':
        drawHeader('Employee Illness Reporting Log', 'Exclusion & Restriction Records');
        
        doc.setFontSize(10);
        doc.text('Facility Name: ________________________________', 15, 40);
        doc.text('Year: ____________', 150, 40);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Big 6 Pathogens (Require Exclusion):', 15, 50);
        doc.setFont(undefined, 'normal');
        doc.text('Norovirus, Hepatitis A, Salmonella Typhi, Shigella, E. coli (STEC), Nontyphoidal Salmonella', 15, 55);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'bold');
        doc.text('Symptoms Requiring Restriction/Exclusion:', 15, 63);
        doc.setFont(undefined, 'normal');
        doc.text('• Diarrhea, Vomiting, Jaundice, Sore throat with fever, Infected wound/boil', 15, 68);
        
        doc.setFontSize(7);
        doc.setFillColor(236, 72, 153);
        doc.setTextColor(255, 255, 255);
        doc.rect(15, 75, pageWidth - 30, 8, 'F');
        doc.setFont(undefined, 'bold');
        doc.text('Date', 17, 79);
        doc.text('Employee', 32, 79);
        doc.text('Symptoms/Diagnosis', 55, 79);
        doc.text('Action', 90, 79);
        doc.text('Return Date', 110, 79);
        doc.text('Medical', 130, 79);
        doc.text('Manager', 147, 79);
        doc.text('Notes', 168, 79);
        
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'normal');
        y = 83;
        for (let i = 0; i < 20; i++) {
          doc.rect(15, y, 15, 10);
          doc.rect(30, y, 23, 10);
          doc.rect(53, y, 35, 10);
          doc.rect(88, y, 20, 10);
          doc.rect(108, y, 20, 10);
          doc.rect(128, y, 17, 10);
          doc.rect(145, y, 20, 10);
          doc.rect(165, y, pageWidth - 180, 10);
          y += 10;
          
          if (y > pageHeight - 30) {
            doc.addPage();
            y = 20;
          }
        }
        
        doc.setFontSize(8);
        doc.setFont(undefined, 'bold');
        doc.text('Action Codes:', 15, pageHeight - 22);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(7);
        doc.text('EX = Excluded from work  |  RE = Restricted from food handling  |  MED = Medical clearance required', 15, pageHeight - 18);
        
        doc.setFontSize(8);
        doc.setFont(undefined, 'italic');
        doc.text('Manager Signature: _________________________  Date: _____________', 15, pageHeight - 10);
        break;

      default:
        throw new Error('Invalid form type');
    }

    const pdfBytes = doc.output('arraybuffer');

    return new Response(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename=${formType}-log.pdf`
      }
    });

  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
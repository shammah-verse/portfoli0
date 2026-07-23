const { PDFDocument, rgb } = require('pdf-lib');
const fs = require('fs');

async function run() {
  const existingPdfBytes = fs.readFileSync('src/assets/cv/MathuCV.pdf');
  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  const pages = pdfDoc.getPages();
  const firstPage = pages[0];
  
  // Draw visible blue link text near the bottom (where AfyaNest/Education usually is)
  firstPage.drawText('https://afyanest.vercel.app/', {
    x: 90,
    y: 184, // Approximate Y position based on typical A4 bottom area for 4th project
    size: 10,
    color: rgb(0, 0, 0.8),
  });

  // Create link annotation over that text
  const linkAnnotation = pdfDoc.context.obj({
    Type: 'Annot',
    Subtype: 'Link',
    Rect: [90, 180, 250, 195], 
    Border: [0, 0, 0],
    A: {
      Type: 'Action',
      S: 'URI',
      URI: 'https://afyanest.vercel.app/',
    },
  });

  const linkAnnotationRef = pdfDoc.context.register(linkAnnotation);
  firstPage.node.addAnnot(linkAnnotationRef);
  
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync('src/assets/cv/MathuCV.pdf', pdfBytes);
}

run().catch(err => console.log(err));

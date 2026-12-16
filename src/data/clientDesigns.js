const clientFiles = import.meta.glob('../assets/client/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default'
});

const clientNamesByFile = {
  'collabo1.png': 'OneTopCoffee',
  'collabo2.png': 'Kigali Bites',
  'collabo3.png': 'Bella Fashion House',
  'collabo4.png': 'Kingdom Ministry',
  'collabo5.png': 'Kigeli Resto',
  'collabo6.png': 'Chapters Studio',
  'collabo7.png': 'The Cozy Bakery',
  'collabo8.png': 'Buy & Get',
  'collabo9.png': 'Chivucha Investment',
  'collabo10.png': 'LifeOS',
  'collabo11.png': 'Intambwe Tech',
  'collabo12.png': 'Akariza Interiors'
};

const titleFromFilename = (filename) => filename
  .replace(/\.[^.]+$/, '')
  .replace(/[_-]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

export const clientDesigns = Object.entries(clientFiles)
  .map(([path, image]) => {
    const filename = path.split('/').pop();
    const clientName = clientNamesByFile[filename];
    return {
      title: clientName ? `ByteFlow × ${clientName}` : titleFromFilename(filename),
      clientName,
      category: 'Client Design',
      description: clientName
        ? `This partner design features the ByteFlow identity alongside ${clientName}, whose name is visible in the supplied artwork. The original collaboration graphic and its promotional message are preserved.`
        : 'This design is displayed as supplied. No client attribution is shown because the image does not identify a client.',
      image
    };
  })
  .sort((first, second) => first.title.localeCompare(second.title));

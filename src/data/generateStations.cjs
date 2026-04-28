// generateStations.cjs
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// 1. Load Excel file
const filePath = path.resolve(__dirname, 'data.xlsx');
const wb = XLSX.readFile(filePath);
const sheet = wb.Sheets[wb.SheetNames[0]];
const allRows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

// 2. Find header row
const headerRowIndex = allRows.findIndex(row =>
    row.some(cell => typeof cell === 'string' && cell.toLowerCase().includes('lat')) &&
    row.some(cell => typeof cell === 'string' && cell.toLowerCase().includes('lon'))
);

if (headerRowIndex === -1) {
    console.error('❌ Header row with LAT & LON not found');
    process.exit(1);
}

const headers = allRows[headerRowIndex];
const dataRows = allRows.slice(headerRowIndex + 1);

// 3. Normalize header strings
const normalize = str => str.toString().trim().toLowerCase().replace(/\s+/g, ' ');

// 4. Define field mapping with fragments
const fieldDefs = {
    name: 'ακτή',
    lat: 'lat',
    lon: 'lon',
    enterococci: 'intestinal enterococci',
    ecoli: 'escherichia coli',
    tarResidue: 'κατάλοιπα πίσσας',
    glass: 'γυαλιά',
    plastics: 'πλαστικά',
    rubber: 'καουτσούκ',
    otherWaste: 'απορρίμματα',
    surface: 'κατάσταση υδάτινης επιφάνειας',
    weather: 'άλλα στοιχεία'
};

// 5. Match fields to header indices
const headerMap = {};
const normalizedHeaders = headers.map(normalize);

for (const [key, fragment] of Object.entries(fieldDefs)) {
    const index = normalizedHeaders.findIndex(h => h.includes(fragment));
    if (index === -1) {
        console.warn(`⚠️  No column found for: ${key}`);
        headerMap[key] = null;
    } else {
        headerMap[key] = index;
    }
}

// 6. Parse and transform rows
const stations = dataRows.map(row => {
    const get = key => {
        const idx = headerMap[key];
        return idx !== null ? (row[idx] || '') : '';
    };

    const lat = parseFloat(get('lat')) || null;
    const lon = parseFloat(get('lon')) || null;

    const enterococci = parseFloat(get('enterococci')) || 0;
    const ecoli = parseFloat(get('ecoli')) || 0;

    // More sensitive pollution calculation
    let pollution = 0;
    if (enterococci > 100) pollution += 1;
    if (ecoli > 100) pollution += 1;
    if (enterococci > 200 || ecoli > 200) pollution += 1;
    if (enterococci > 500 || ecoli > 500) pollution += 1;

    // Waste markers
    const isYes = val => normalize(val).includes('ναι');

    const extras = [];
    if (isYes(get('tarResidue'))) extras.push('Tar residue');
    if (isYes(get('glass'))) extras.push('Glass');
    if (isYes(get('plastics'))) extras.push('Plastics');
    if (isYes(get('rubber'))) extras.push('Rubber');
    if (isYes(get('otherWaste'))) extras.push('Other waste');

    if (!extras.length) extras.push('No waste');

    extras.push(`Surface: ${get('surface')}`);
    extras.push(`Weather: ${get('weather')}`);

    return {
        name: `${get('name')} (S. Aegean)`,
        lat,
        lng: lon,
        pollution,
        extraInfo: extras.join(', ')
    };
});

// 7. Write to JS file
const outPath = path.resolve(__dirname, 'stationData.js');
const outContent = `const stationData = ${JSON.stringify(stations, null, 2)};\n\nexport default stationData;\n`;
fs.writeFileSync(outPath, outContent, 'utf8');

console.log(`✅ Wrote ${stations.length} stations to ${outPath}`);

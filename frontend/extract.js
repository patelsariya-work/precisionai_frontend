const fs = require('fs');
let code = fs.readFileSync('src/app/analysis/page.tsx', 'utf8');

// We just need the DEMO_PATIENTS and MOCK_ANALYSIS objects.
// Let's replace the export default with our own JSON dump
code = code.replace(/export default function AnalysisPage[\s\S]*/, 
fs.writeFileSync('extracted.json', JSON.stringify({
    patients: DEMO_PATIENTS,
    analyses: MOCK_ANALYSIS
}, null, 2));
console.log('Done!');
);
// Remove TS type annotations from the consts
code = code.replace(/const DEMO_PATIENTS: Record<string, any>/g, 'const DEMO_PATIENTS');
code = code.replace(/const MOCK_ANALYSIS: Record<string, any>/g, 'const MOCK_ANALYSIS');
code = code.replace(/"use client";/g, '');
code = code.replace(/import .*? from .*?;/g, '');

fs.writeFileSync('temp.js', code);

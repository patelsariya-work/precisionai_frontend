# -*- coding: utf-8 -*-

# Read original file
with open(r'C:\Users\patel\.gemini\antigravity\scratch\precisionai\frontend\src\app\analysis\page.tsx', 'r', encoding='utf-8') as f:
    orig_content = f.read()

# Read current file
with open(r'D:\precisionai\frontend\src\app\analysis\page.tsx', 'r', encoding='utf-8') as f:
    curr_content = f.read()

# Extract helper components from original
import re
# Find everything from end of MOCK_ANALYSIS to export default function
match = re.search(r'(const severityColor.*?)(?=export default function AnalysisPage)', orig_content, re.DOTALL)
if match:
    helpers = match.group(1)
    # Inject before export default function AnalysisPage in current file
    curr_content = curr_content.replace('export default function AnalysisPage', helpers + '\nexport default function AnalysisPage')
    
    with open(r'D:\precisionai\frontend\src\app\analysis\page.tsx', 'w', encoding='utf-8') as f:
        f.write(curr_content)
    print("Helpers injected successfully!")
else:
    print("Could not find helpers in original file.")

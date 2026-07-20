import pypandoc

try:
    print('Downloading pandoc...')
    pypandoc.download_pandoc()
except Exception as e:
    print('Download err:', e)

md_file = r'C:\Users\patel\.gemini\antigravity\brain\2532c4cb-e4c3-4eb7-ad00-7721417d87f3\PRECISIONAI_SOLUTION_PROPOSAL_HUMANIZED.md'
docx_file = r'D:\SariyaPatel_Agilisium\PrecisionAI_Solution_Proposal.docx'
try:
    pypandoc.convert_file(md_file, 'docx', outputfile=docx_file)
    print(f'Done: {docx_file}')
except Exception as e:
    print('Convert err:', e)

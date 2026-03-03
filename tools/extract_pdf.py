from pypdf import PdfReader
from pathlib import Path

pdf_path = Path(__file__).resolve().parents[1] / 'ASHOK_KUMAR_D-1.pdf'
out_path = Path(__file__).resolve().parents[1] / 'resume_text.txt'

reader = PdfReader(str(pdf_path))
texts = []
for p in reader.pages:
    try:
        texts.append(p.extract_text() or '')
    except Exception as e:
        texts.append('')

out_path.write_text('\n\n'.join(texts), encoding='utf-8')
print('Extracted text saved to', out_path)

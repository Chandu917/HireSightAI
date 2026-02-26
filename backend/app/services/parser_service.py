from fastapi import UploadFile
import pypdf
import docx
import io

class ParserService:
    async def parse(self, file: UploadFile) -> str:
        filename = file.filename.lower()
        content = await file.read()
        
        if filename.endswith('.pdf'):
            return self._parse_pdf(content)
        elif filename.endswith('.docx'):
            return self._parse_docx(content)
        else:
            # Assume text if unknown but try to decode
            try:
                return content.decode('utf-8')
            except:
                raise ValueError("Unsupported file format. Please upload PDF or DOCX.")

    def _parse_pdf(self, content: bytes) -> str:
        pdf_reader = pypdf.PdfReader(io.BytesIO(content))
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        return text

    def _parse_docx(self, content: bytes) -> str:
        doc = docx.Document(io.BytesIO(content))
        text = ""
        for para in doc.paragraphs:
            text += para.text + "\n"
        return text

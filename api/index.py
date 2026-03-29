import os
import io
import json
import re
from fastapi import FastAPI, UploadFile, File, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from dotenv import load_dotenv
from xhtml2pdf import pisa

load_dotenv()

app = FastAPI()

# CORS middleware - allow same domain
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY not found in environment variables")

genai.configure(api_key=api_key)
model = genai.GenerativeModel('gemini-2.5-flash')

def clean_json_response(raw_text):
    clean_text = re.sub(r'```json\n?|```', '', raw_text).strip()
    return json.loads(clean_text)

@app.post("/api/parse-doc")
async def parse_document(file: UploadFile = File(...)):
    try:
        img_bytes = await file.read()
        img_data = {
            "mime_type": file.content_type or "image/jpeg",
            "data": img_bytes,
        }
        prompt = "Analyze this document image. Return JSON: [{\"type\": \"text\", \"content\": \"...\"}, {\"type\": \"table\", \"content\": \"...\"}]"
        response = model.generate_content([img_data, prompt])
        return {"blocks": clean_json_response(response.text)}
    except Exception as e:
        print(f"Parse Error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-doc")
async def generate_document(file: UploadFile = File(...)):
    try:
        img_bytes = await file.read()
        img_data = {
            "mime_type": file.content_type or "image/jpeg",
            "data": img_bytes,
        }
        prompt = """Recreate this document as clean, PDF-ready HTML. Requirements:
1. Use h1, h2, h3, p, ul, ol, table elements ONLY
2. NO decorative elements, borders, sidebars, or gradients
3. Use basic inline CSS only
4. Extract exact text and data from the image
5. Return ONLY HTML body content (no <html>, <head>, <body> tags)
6. Make it professional and clean for A4 printing

Example:
<h1>Title</h1>
<h2>Section</h2>
<p>Content</p>
<table><tr><td>Data</td></tr></table>"""
        
        response = model.generate_content([img_data, prompt])
        html_code = response.text.replace("```html", "").replace("```", "").replace("<html>", "").replace("</html>", "").replace("<body>", "").replace("</body>", "").replace("<head>", "<!--").replace("</head>", "-->").strip()
        return {"html": html_code}
    except Exception as e:
        print(f"Generate Error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/export-pdf")
async def export_pdf(data: dict):
    try:
        html_content = data.get("html", "")
        
        pdf_template = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
@page {{
    size: A4;
    margin: 20mm;
}}
* {{
    margin: 0;
    padding: 0;
    border: none;
    background: transparent !important;
}}
body {{
    font-family: 'Arial', 'Helvetica', sans-serif;
    font-size: 11pt;
    color: #000;
    line-height: 1.5;
}}
h1 {{
    font-size: 18pt;
    font-weight: bold;
    margin-top: 12pt;
    margin-bottom: 12pt;
    page-break-after: avoid;
}}
h2 {{
    font-size: 14pt;
    font-weight: bold;
    margin-top: 10pt;
    margin-bottom: 8pt;
    page-break-after: avoid;
}}
h3 {{
    font-size: 12pt;
    font-weight: bold;
    margin-top: 8pt;
    margin-bottom: 6pt;
    page-break-after: avoid;
}}
p {{
    margin-bottom: 8pt;
    text-align: justify;
}}
ul, ol {{
    margin-left: 20pt;
    margin-bottom: 8pt;
}}
li {{
    margin-bottom: 4pt;
}}
table {{
    width: 100%;
    border-collapse: collapse;
    margin: 12pt 0;
    page-break-inside: avoid;
}}
th, td {{
    border: 1px solid #333;
    padding: 6pt;
    text-align: left;
}}
th {{
    background-color: #f0f0f0;
    font-weight: bold;
}}
</style>
</head>
<body>
{html_content}
</body>
</html>"""

        pdf_buffer = io.BytesIO()
        pisa_status = pisa.CreatePDF(
            src=io.BytesIO(pdf_template.encode("utf-8")),
            dest=pdf_buffer
        )

        if pisa_status.err:
            print("PISA ERROR:", pisa_status.err)
            raise HTTPException(status_code=500, detail="PDF Render Error")

        pdf_bytes = pdf_buffer.getvalue()
        if not pdf_bytes:
            raise HTTPException(status_code=500, detail="Generated PDF is empty")

        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={
                "Content-Disposition": "attachment; filename=Zenvor_Document.pdf",
                "Content-Length": str(len(pdf_bytes))
            }
        )
    except Exception as e:
        print(f"PDF Export Error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

# Vercel requires this export
handler = app

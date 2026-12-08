# CV

- `Tasif_Hossain_Emon_CV.docx` — editable source (opens in Google Docs / Word).
- `build_cv.py` — regenerates the .docx and an HTML version from one content block.

Rebuild:

```bash
pip install python-docx
python cv/build_cv.py cv/Tasif_Hossain_Emon_CV.docx cv/cv.html
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --no-pdf-header-footer \
  --print-to-pdf="G:/GitRepos/tasifHE.github.io/public/assets/CV/CV.pdf" \n  "file:///G:/GitRepos/tasifHE.github.io/cv/cv.html"
```

`public/assets/CV/CV.pdf` is what the site's "Download CV" links serve.

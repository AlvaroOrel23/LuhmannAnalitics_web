import unicodedata
import re

def generar_slug(texto):
    texto=unicodedata.normalize('NFKD', texto).encode('ascii', 'ignore').decode('utf-8')
    return re.sub(r'[-\s]+', '-', re.sub(r'[^\w\s-]', '', texto).strip().lower())
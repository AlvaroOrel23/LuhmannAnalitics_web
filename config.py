import os
from dotenv import load_dotenv

# Carga las variables del archivo .env al entorno de Python
load_dotenv()

class Config:
    # Obtiene la clave secreta o usa una por defecto si el archivo .env falta
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'clave_de_respaldo_insegura'
    DEBUG = os.environ.get('FLASK_DEBUG') == '1'
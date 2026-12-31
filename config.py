import os
from dotenv import load_dotenv

# Carga las variables del archivo .env al entorno de Python
load_dotenv()

class Config:
    # Obtiene la clave secreta o usa una por defecto si el archivo .env falta
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'clave_de_respaldo_insegura'
    DEBUG = os.environ.get('FLASK_DEBUG') == '1'
    #Obtiene la URL de la BD desde el .env
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL')
    #Apaga una función que consume memoria innecesaria
    SQLALCHEMY_TRACK_MODIFICATIONS = False
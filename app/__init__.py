import os
from flask import Flask 
from config import Config
from flask_sqlalchemy import SQLAlchemy
from flask_admin import Admin
from flask_admin.contrib.sqla import ModelView
from flask_admin.form import ImageUploadField

db = SQLAlchemy()
admin = Admin(name='Luhmann Admin')

# Definimos la ruta de la carpeta static y aseguramos que exista el directorio de destino
STATIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'frontend', 'static')
PUBLICACIONES_IMG_DIR = os.path.join(STATIC_DIR, 'img', 'publicaciones')
os.makedirs(PUBLICACIONES_IMG_DIR, exist_ok=True)

# --- 1. CLASE PERSONALIZADA PARA FLASK-ADMIN ---
class PublicacionView(ModelView):
    form_excluded_columns = ['slug']
    
    form_extra_fields = {
        'imagen_portada': ImageUploadField(
            'Imagen de Portada',
            base_path=STATIC_DIR,
            relative_path='img/publicaciones/',
            namegen=lambda obj, file_data: file_data.filename,
            # Añade explícitamente el formato webp a la lista blanca
            allowed_extensions=('jpeg', 'jpg', 'png', 'gif', 'webp') 
        )
    }

def create_app():
    app = Flask(__name__, 
                template_folder='frontend/templates',
                static_folder='frontend/static')
    
    app.config.from_object(Config)
    db.init_app(app)
    admin.init_app(app)

    from app.backend.routes.web_routes import main_bp
    app.register_blueprint(main_bp)

    from app.backend.models.bd_models import CategoriaServicio, Servicio, Publicacion, MensajeContacto

    # --- 2. REGISTRO DE VISTAS EN EL ADMIN ---
    admin.add_view(ModelView(CategoriaServicio, db.session))
    admin.add_view(ModelView(Servicio, db.session))
    
    # Reemplazamos el ModelView normal por nuestro PublicacionView personalizado
    admin.add_view(PublicacionView(Publicacion, db.session))
    
    admin.add_view(ModelView(MensajeContacto, db.session))

    with app.app_context():
        db.create_all()

    return app
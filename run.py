from app import create_app
from app.backend.models.bd_models import db

# Construye la aplicación
app = create_app()

if __name__ == '__main__':
    # Enciende el servidor localmente
    app.run()
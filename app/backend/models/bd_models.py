from datetime import datetime, timezone
from sqlalchemy import event
from app import db 
from app.backend.utils.slugify import generar_slug


# 1. TABLA DE CATEGORÍAS DE SERVICIOS
class CategoriaServicio(db.Model):
    __tablename__ = 'categorias_servicio'
    id = db.Column(db.Integer, primary_key=True)
    slug_html = db.Column(db.String(50))
    titulo_header = db.Column(db.String(150), nullable=False)
    descripcion_header = db.Column(db.Text, nullable=False)
    servicios = db.relationship('Servicio', backref='categoria', lazy=True, order_by='Servicio.orden')
    
    def __repr__(self):
        return self.titulo_header

# 2. TABLA DE SERVICIOS INDIVIDUALES
class Servicio(db.Model):
    __tablename__ = 'servicios'
    id = db.Column(db.Integer, primary_key=True)
    categoria_id = db.Column(db.Integer, db.ForeignKey('categorias_servicio.id'), nullable=False)
    titulo = db.Column(db.String(200), nullable=False)
    descripcion = db.Column(db.Text, nullable=False)
    bullets = db.Column(db.JSON, nullable=True)
    bg_image = db.Column(db.String(500), nullable=True)
    mostrar_boton = db.Column(db.Boolean, default=False)
    orden = db.Column(db.Integer, default=0)
    
    def __repr__(self):
        return self.titulo

# 3. TABLA DE PUBLICACIONES
class Publicacion(db.Model):
    __tablename__ = 'publicaciones'
    id = db.Column(db.Integer, primary_key=True)
    titulo = db.Column(db.String(255), nullable=False)
    slug = db.Column(db.String(255), nullable=False, unique=True)
    categoria = db.Column(db.String(50), nullable=False, default='General')
    resumen = db.Column(db.Text, nullable=False)
    contenido = db.Column(db.Text, nullable=False)
    imagen_portada = db.Column(db.String(500), nullable=True)
    autor = db.Column(db.String(100), nullable=True)
    estado = db.Column(db.String(20), default='Borrador')
    fecha_creacion = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    
    def __repr__(self):
        return f'{self.titulo} ({self.estado})'

# 4. TABLA DE FORMULARIOS
class MensajeContacto(db.Model):
    __tablename__ = 'mensajes_contacto'
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(150), nullable=False)
    correo = db.Column(db.String(150), nullable=False)
    empresa = db.Column(db.String(150), nullable=True)
    servicio_interes = db.Column(db.String(200), nullable=True)
    mensaje = db.Column(db.Text, nullable=False)
    fecha_envio = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    leido = db.Column(db.Boolean, default=False)

    def __repr__(self):
        return f'Mensaje de {self.nombre}'


# ==========================================
# EVENTOS Y TRIGGERS DE LA BASE DE DATOS
# ==========================================

def autogenerar_slug_publicacion(mapper, connection, target):
    """
    Se ejecuta automáticamente antes de insertar o actualizar un registro en la tabla Publicacion.
    Si el campo slug está vacío, lo rellena usando la función generar_slug procesando el título.
    """
    if not target.slug and target.titulo:
        target.slug = generar_slug(target.titulo)

def autogenerar_slug_categoria(mapper, connection, target):
    """
    Se ejecuta automáticamente antes de insertar o actualizar un registro en CategoriaServicio.
    Si el campo slug_html está vacío, lo rellena usando la función generar_slug procesando el titulo_header.
    """
    if not target.slug_html and target.titulo_header:
        target.slug_html = generar_slug(target.titulo_header)

# Vincular la función a los eventos del ciclo de vida del modelo Publicacion
event.listen(Publicacion, 'before_insert', autogenerar_slug_publicacion)
event.listen(Publicacion, 'before_update', autogenerar_slug_publicacion)

# Vincular la función a los eventos del ciclo de vida del modelo CategoriaServicio
event.listen(CategoriaServicio, 'before_insert', autogenerar_slug_categoria)
event.listen(CategoriaServicio, 'before_update', autogenerar_slug_categoria)
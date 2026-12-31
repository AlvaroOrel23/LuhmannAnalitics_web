from flask import Blueprint, render_template, request
from app.backend.models.bd_models import CategoriaServicio, Publicacion, Servicio

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    publicaciones_bd = Publicacion.query.filter_by(estado='Publicado').order_by(Publicacion.fecha_creacion.desc()).limit(3).all()
    return render_template('pages/index.html', publicaciones=publicaciones_bd)
    

@main_bp.route('/nosotros')
def nosotros():
    return render_template('pages/nosotros.html')

@main_bp.route('/servicios')
def servicios():
    categorias_bd = CategoriaServicio.query.all()
    return render_template('pages/servicios.html', categorias=categorias_bd)

@main_bp.route('/publicaciones')
def publicaciones():
    publicaciones_bd = Publicacion.query.filter_by(estado='Publicado').order_by(Publicacion.fecha_creacion.desc()).all()
    return render_template('pages/publicaciones.html', publicaciones=publicaciones_bd)

@main_bp.route('/contacto')
def contacto():
    servicios_db= Servicio.query.all()
    servicio_seleccionado = request.args.get('servicio', '')
    return render_template('pages/contacto.html',
                           servicios=servicios_db,
                           servicio_seleccionado=servicio_seleccionado)

@main_bp.route('/publicaciones/<slug>')
def leer_publicacion(slug):
    articulo = Publicacion.query.filter_by(slug=slug, estado='Publicado').first_or_404()

    recientes=Publicacion.query.filter(
        Publicacion.id != articulo.id,
        Publicacion.estado == 'Publicado'
    ).order_by(Publicacion.fecha_creacion.desc()).limit(4).all()

    return render_template('pages/articulo.html', articulo=articulo, recientes=recientes)
from flask import Blueprint, render_template

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    return render_template('home/index.html')

@main_bp.route('/nosotros')
def nosotros():
    return render_template('home/nosotros.html')

@main_bp.route('/servicios')
def servicios():
    return render_template('home/servicios.html')

@main_bp.route('/publicaciones')
def publicaciones():
    return render_template('home/publicaciones.html')

@main_bp.route('/contacto')
def contacto():
    return render_template('home/contacto.html')
#   controlador de rotas
from flask import Blueprint, render_template

bp_rotas = Blueprint("bp_rotas", __name__,static_folder="../static", template_folder="../templates")#    <-- cria o bp e referencia templates e static

@bp_rotas.route("/")
def index():
    return render_template("index.html")
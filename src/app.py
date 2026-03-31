from flask import Flask, render_template, Blueprint
from routes.controller import bp_rotas


app = Flask(__name__)

app.register_blueprint(bp_rotas)

if __name__ == "__main__":
    app.run(debug=True)
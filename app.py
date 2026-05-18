from flask import Flask, jsonify, render_template
import requests

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/personas", methods=["GET"])
def obtener_personas():

    try:

        url = "https://randomuser.me/api/?results=10"

        response = requests.get(url)

        if response.status_code != 200:
            return jsonify({
                "error": "No se pudo obtener información"
            }), 500

        data = response.json()

        personas = []

        for persona in data["results"]:

            persona_data = {
                "nombre": f"{persona['name']['first']} {persona['name']['last']}",
                "genero": persona["gender"],
                "ubicacion": f"{persona['location']['city']}, {persona['location']['country']}",
                "correo": persona["email"],
                "fecha_nacimiento": persona["dob"]["date"][:10],
                "fotografia": persona["picture"]["large"]
            }

            personas.append(persona_data)

        return jsonify(personas)

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
from flask import Flask
from routes.routes import router
from utils.json_encoder import MongoJSONEncoder 
from flask_cors import CORS
from dotenv import load_dotenv
import os

load_dotenv()
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})
app.json = MongoJSONEncoder(app)
app.url_map.strict_slashes = False
app.register_blueprint(router)

if __name__ == '__main__':
    app.run(
        host=os.getenv("FLASK_HOST", "0.0.0.0"),
        port=int(os.getenv("FLASK_PORT", "5000")),
        debug=os.getenv("FLASK_DEBUG", "1") == "1"
    )

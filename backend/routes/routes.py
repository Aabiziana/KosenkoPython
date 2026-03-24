from flask import Blueprint

from routes.positions import position_router
from routes.organizations import organization_router 
from routes.departments import department_router
from routes.employees import employee_router
from routes.orders import order_router

router = Blueprint('/', __name__, url_prefix="/api")
router.register_blueprint(position_router)
router.register_blueprint(organization_router)
router.register_blueprint(department_router)
router.register_blueprint(employee_router)
router.register_blueprint(order_router)

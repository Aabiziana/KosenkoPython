from flask import Blueprint

from controllers.departments import DepartmentController


department_router = Blueprint("departments", __name__, url_prefix="/departments")
controller = DepartmentController()


@department_router.get("/")
def get_all():
    return controller.get_all()


@department_router.get("/<id>")
def get_one(id: str):
    return controller.get_one(id)


@department_router.post("/")
def post():
    return controller.post()


@department_router.put("/")
def put():
    return controller.put()


@department_router.delete("/<id>")
def delete(id: str):
    return controller.delete(id)

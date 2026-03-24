from bson import ObjectId

from repositories.departments import DepartmentRepository
from utils.error_handler import ErrorHandler


class DepartmentService:
    def __init__(self):
        self.repository = DepartmentRepository()
        self.error_handler = ErrorHandler()

    def get_all(self):
        return self.repository.find_all()

    def get_one(self, id):
        self.error_handler.validate_object_id(id)
        return self.repository.find_one(ObjectId(id))

    def create(self, data):
        self.error_handler.validate_required_fields(data, ["title", "code", "head"])
        self.error_handler.validate_string_field(data["title"], "title")
        self.error_handler.validate_string_field(data["code"], "code")
        self.error_handler.validate_string_field(data["head"], "head")

        department = {
            "title": data["title"].strip(),
            "code": data["code"].strip(),
            "head": data["head"].strip()
        }
        result = self.repository.insert(department)
        return {"_id": result.inserted_id}

    def update(self, data):
        self.error_handler.validate_required_fields(data, ["_id", "title", "code", "head"])
        self.error_handler.validate_object_id(data["_id"])
        self.error_handler.validate_string_field(data["title"], "title")
        self.error_handler.validate_string_field(data["code"], "code")
        self.error_handler.validate_string_field(data["head"], "head")

        id = ObjectId(data["_id"])
        department = {
            "title": data["title"].strip(),
            "code": data["code"].strip(),
            "head": data["head"].strip()
        }
        result = self.repository.replace(id, department)
        self.error_handler.validate_document(result.matched_count)
        return {"success": True}

    def delete(self, id):
        self.error_handler.validate_object_id(id)
        result = self.repository.delete(ObjectId(id))
        self.error_handler.validate_document(result.deleted_count)
        return {"success": True}

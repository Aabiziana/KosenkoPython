from bson import ObjectId
from datetime import datetime

from repositories.employees import EmployeeRepository
from utils.error_handler import ErrorHandler


class EmployeeService:
    def __init__(self):
        self.repository = EmployeeRepository()
        self.error_handler = ErrorHandler()

    def get_all(self):
        return self.repository.find_all()

    def get_one(self, id):
        self.error_handler.validate_object_id(id)
        return self.repository.find_one(ObjectId(id))

    def create(self, data):
        self.error_handler.validate_required_fields(
            data,
            ["lastname", "firstname", "patronymic", "position", "department", "hire_date", "personnel_number"]
        )
        self.error_handler.validate_string_field(data["lastname"], "lastname")
        self.error_handler.validate_string_field(data["firstname"], "firstname")
        self.error_handler.validate_string_field(data["patronymic"], "patronymic")
        self.error_handler.validate_object_id(data["position"])
        self.error_handler.validate_object_id(data["department"])
        self.error_handler.validate_date_field(data["hire_date"], "hire_date")
        self.error_handler.validate_string_field(data["personnel_number"], "personnel_number")

        employee = {
            "lastname": data["lastname"].strip(),
            "firstname": data["firstname"].strip(),
            "patronymic": data["patronymic"].strip(),
            "position": ObjectId(data["position"]),
            "department": ObjectId(data["department"]),
            "hire_date": datetime.strptime(data["hire_date"].strip(), "%Y-%m-%d"),
            "personnel_number": data["personnel_number"].strip()
        }
        result = self.repository.insert(employee)
        return {"_id": result.inserted_id}

    def update(self, data):
        self.error_handler.validate_required_fields(
            data,
            ["_id", "lastname", "firstname", "patronymic", "position", "department", "hire_date", "personnel_number"]
        )
        self.error_handler.validate_object_id(data["_id"])
        self.error_handler.validate_string_field(data["lastname"], "lastname")
        self.error_handler.validate_string_field(data["firstname"], "firstname")
        self.error_handler.validate_string_field(data["patronymic"], "patronymic")
        self.error_handler.validate_object_id(data["position"])
        self.error_handler.validate_object_id(data["department"])
        self.error_handler.validate_date_field(data["hire_date"], "hire_date")
        self.error_handler.validate_string_field(data["personnel_number"], "personnel_number")

        id = ObjectId(data["_id"])
        employee = {
            "lastname": data["lastname"].strip(),
            "firstname": data["firstname"].strip(),
            "patronymic": data["patronymic"].strip(),
            "position": ObjectId(data["position"]),
            "department": ObjectId(data["department"]),
            "hire_date": datetime.strptime(data["hire_date"].strip(), "%Y-%m-%d"),
            "personnel_number": data["personnel_number"].strip()
        }
        result = self.repository.replace(id, employee)
        self.error_handler.validate_document(result.matched_count)
        return {"success": True}

    def delete(self, id):
        self.error_handler.validate_object_id(id)
        result = self.repository.delete(ObjectId(id))
        self.error_handler.validate_document(result.deleted_count)
        return {"success": True}

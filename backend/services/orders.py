from bson import ObjectId
from datetime import datetime

from repositories.orders import OrderRepository
from repositories.order_details import OrderDetailRepository
from utils.error_handler import ErrorHandler


class OrderService:
    def __init__(self):
        self.orders_repository = OrderRepository()
        self.order_details_repository = OrderDetailRepository()
        self.error_handler = ErrorHandler()

    def get_all(self):
        return self.orders_repository.find_all()

    def get_one(self, id):
        self.error_handler.validate_object_id(id)
        return self.orders_repository.find_one(ObjectId(id))

    def create(self, data):
        self.error_handler.validate_required_fields(
            data,
            [
                "number",
                "date",
                "organization",
                "order_type",
                "employee",
                "old_position",
                "new_position",
                "old_department",
                "new_department",
                "effective_date",
                "reason"
            ]
        )
        self.error_handler.validate_string_field(data["number"], "number")
        self.error_handler.validate_date_field(data["date"], "date")
        self.error_handler.validate_object_id(data["organization"])
        self.error_handler.validate_string_field(data["order_type"], "order_type")
        self.error_handler.validate_object_id(data["employee"])
        self.error_handler.validate_object_id(data["old_position"])
        self.error_handler.validate_object_id(data["new_position"])
        self.error_handler.validate_object_id(data["old_department"])
        self.error_handler.validate_object_id(data["new_department"])
        self.error_handler.validate_date_field(data["effective_date"], "effective_date")
        self.error_handler.validate_string_field(data["reason"], "reason")

        order = {
            "number": data["number"].strip(),
            "date": datetime.strptime(data["date"].strip(), "%Y-%m-%d"),
            "organization": ObjectId(data["organization"]),
            "order_type": data["order_type"].strip()
        }
        result = self.orders_repository.insert(order)

        order_detail = {
            "_id": result.inserted_id,
            "employee": ObjectId(data["employee"]),
            "old_position": ObjectId(data["old_position"]),
            "new_position": ObjectId(data["new_position"]),
            "old_department": ObjectId(data["old_department"]),
            "new_department": ObjectId(data["new_department"]),
            "effective_date": datetime.strptime(data["effective_date"].strip(), "%Y-%m-%d"),
            "reason": data["reason"].strip()
        }
        detail_result = self.order_details_repository.insert(order_detail)
        return {"_id": detail_result.inserted_id}

    def update(self, data):
        self.error_handler.validate_required_fields(
            data,
            [
                "_id",
                "number",
                "date",
                "organization",
                "order_type",
                "employee",
                "old_position",
                "new_position",
                "old_department",
                "new_department",
                "effective_date",
                "reason"
            ]
        )
        self.error_handler.validate_object_id(data["_id"])
        self.error_handler.validate_string_field(data["number"], "number")
        self.error_handler.validate_date_field(data["date"], "date")
        self.error_handler.validate_object_id(data["organization"])
        self.error_handler.validate_string_field(data["order_type"], "order_type")
        self.error_handler.validate_object_id(data["employee"])
        self.error_handler.validate_object_id(data["old_position"])
        self.error_handler.validate_object_id(data["new_position"])
        self.error_handler.validate_object_id(data["old_department"])
        self.error_handler.validate_object_id(data["new_department"])
        self.error_handler.validate_date_field(data["effective_date"], "effective_date")
        self.error_handler.validate_string_field(data["reason"], "reason")

        id = ObjectId(data["_id"])
        order = {
            "number": data["number"].strip(),
            "date": datetime.strptime(data["date"].strip(), "%Y-%m-%d"),
            "organization": ObjectId(data["organization"]),
            "order_type": data["order_type"].strip()
        }
        self.orders_repository.replace(id, order)

        order_detail = {
            "employee": ObjectId(data["employee"]),
            "old_position": ObjectId(data["old_position"]),
            "new_position": ObjectId(data["new_position"]),
            "old_department": ObjectId(data["old_department"]),
            "new_department": ObjectId(data["new_department"]),
            "effective_date": datetime.strptime(data["effective_date"].strip(), "%Y-%m-%d"),
            "reason": data["reason"].strip()
        }
        result = self.order_details_repository.replace(id, order_detail)
        self.error_handler.validate_document(result.matched_count)
        return {"success": True}

    def delete(self, id):
        self.error_handler.validate_object_id(id)
        result = self.orders_repository.delete(ObjectId(id))
        self.error_handler.validate_document(result.deleted_count)
        self.order_details_repository.delete(ObjectId(id))
        return {"success": True}

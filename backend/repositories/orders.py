from utils.database import get_collection


class OrderRepository:
    def __init__(self):
        self.collection = get_collection("orders")

    def find_all(self):
        return list(self.collection.aggregate([
            {"$lookup": {
                "from": "organizations",
                "localField": "organization",
                "foreignField": "_id",
                "as": "organization"
            }},
            {"$unwind": "$organization"},
            {"$set": {
                "date": {"$dateToString": {"format": "%Y-%m-%d", "date": "$date"}}
            }}
        ]))

    def find_one(self, id):
        return list(self.collection.aggregate([
            {"$match": {"_id": id}},
            {"$lookup": {
                "from": "order_details",
                "localField": "_id",
                "foreignField": "_id",
                "as": "details"
            }},
            {"$unwind": "$details"},
            {"$lookup": {
                "from": "employees",
                "localField": "details.employee",
                "foreignField": "_id",
                "as": "employee"
            }},
            {"$unwind": "$employee"},
            {"$lookup": {
                "from": "positions",
                "localField": "details.old_position",
                "foreignField": "_id",
                "as": "old_position"
            }},
            {"$unwind": "$old_position"},
            {"$lookup": {
                "from": "positions",
                "localField": "details.new_position",
                "foreignField": "_id",
                "as": "new_position"
            }},
            {"$unwind": "$new_position"},
            {"$lookup": {
                "from": "departments",
                "localField": "details.old_department",
                "foreignField": "_id",
                "as": "old_department"
            }},
            {"$unwind": "$old_department"},
            {"$lookup": {
                "from": "departments",
                "localField": "details.new_department",
                "foreignField": "_id",
                "as": "new_department"
            }},
            {"$unwind": "$new_department"},
            {"$lookup": {
                "from": "organizations",
                "localField": "organization",
                "foreignField": "_id",
                "as": "organization"
            }},
            {"$unwind": "$organization"},
            {"$project": {
                "_id": 1,
                "number": 1,
                "date": {"$dateToString": {"format": "%Y-%m-%d", "date": "$date"}},
                "organization": 1,
                "order_type": 1,
                "employee": 1,
                "old_position": 1,
                "new_position": 1,
                "old_department": 1,
                "new_department": 1,
                "effective_date": {"$dateToString": {"format": "%Y-%m-%d", "date": "$details.effective_date"}},
                "reason": "$details.reason"
            }}
        ]))[0]

    def insert(self, order):
        return self.collection.insert_one(order)

    def replace(self, id, order):
        return self.collection.replace_one({"_id": id}, order)

    def delete(self, id):
        return self.collection.delete_one({"_id": id})

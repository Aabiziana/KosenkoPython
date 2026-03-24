from utils.database import get_collection


class EmployeeRepository:
    def __init__(self):
        self.collection = get_collection("employees")

    def find_all(self):
        return list(self.collection.aggregate([
            {"$lookup": {
                "from": "positions",
                "localField": "position",
                "foreignField": "_id",
                "as": "position"
            }},
            {"$unwind": "$position"},
            {"$lookup": {
                "from": "departments",
                "localField": "department",
                "foreignField": "_id",
                "as": "department"
            }},
            {"$unwind": "$department"}
        ]))

    def find_one(self, id):
        return list(self.collection.aggregate([
            {"$match": {"_id": id}},
            {"$lookup": {
                "from": "positions",
                "localField": "position",
                "foreignField": "_id",
                "as": "position"
            }},
            {"$unwind": "$position"},
            {"$lookup": {
                "from": "departments",
                "localField": "department",
                "foreignField": "_id",
                "as": "department"
            }},
            {"$unwind": "$department"}
        ]))[0]

    def insert(self, employee):
        return self.collection.insert_one(employee)

    def replace(self, id, employee):
        return self.collection.replace_one({"_id": id}, employee)

    def delete(self, id):
        return self.collection.delete_one({"_id": id})

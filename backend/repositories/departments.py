from utils.database import get_collection


class DepartmentRepository:
    def __init__(self):
        self.collection = get_collection("departments")

    def find_all(self):
        return list(self.collection.find())

    def find_one(self, id):
        return self.collection.find_one({"_id": id})

    def insert(self, department):
        return self.collection.insert_one(department)

    def replace(self, id, department):
        return self.collection.replace_one({"_id": id}, department)

    def delete(self, id):
        return self.collection.delete_one({"_id": id})

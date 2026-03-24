from utils.database import get_collection


class OrderDetailRepository:
    def __init__(self):
        self.collection = get_collection("order_details")

    def insert(self, order_detail):
        return self.collection.insert_one(order_detail)

    def replace(self, id, order_detail):
        return self.collection.replace_one({"_id": id}, order_detail)

    def delete(self, id):
        return self.collection.delete_one({"_id": id})

class Validators:
    @staticmethod
    def validate_product_data(data):
        required = ['name', 'sku', 'unit_price']
        for field in required:
            if field not in data:
                return False, f"Missing {field}"
        if data['unit_price'] < 0:
            return False, "Price cannot be negative"
        return True, "Valid"
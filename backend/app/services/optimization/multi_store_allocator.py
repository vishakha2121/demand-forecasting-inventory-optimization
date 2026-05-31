class MultiStoreAllocator:
    def allocate_inventory(self, total_inventory, store_demands):
        total_demand = sum(store_demands)
        if total_demand == 0:
            return [total_inventory / len(store_demands)] * len(store_demands)
        
        allocation = [(demand / total_demand) * total_inventory for demand in store_demands]
        return allocation
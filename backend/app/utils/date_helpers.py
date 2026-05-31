from datetime import datetime, timedelta

class DateHelpers:
    @staticmethod
    def get_date_range(start_date, end_date):
        dates = []
        current = start_date
        while current <= end_date:
            dates.append(current)
            current += timedelta(days=1)
        return dates
    
    @staticmethod
    def is_weekend(date):
        return date.weekday() >= 5
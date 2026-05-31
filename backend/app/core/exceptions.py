class AppException(Exception):
    def __init__(self, message, status_code=400):
        self.message = message
        self.status_code = status_code
        super().__init__(message)

class NotFoundError(AppException):
    def __init__(self, resource):
        super().__init__(f"{resource} not found", 404)

class ValidationError(AppException):
    def __init__(self, message):
        super().__init__(message, 422)
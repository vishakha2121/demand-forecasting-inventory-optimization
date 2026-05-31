from app.services.optimization.safety_stock_calculator import SafetyStockCalculator

def test_safety_stock():
    calc = SafetyStockCalculator()
    result = calc.calculate(1000, 7)
    assert result > 0
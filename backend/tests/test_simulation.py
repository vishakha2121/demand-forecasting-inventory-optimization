import pytest
import sys
import os
from pathlib import Path

# Add parent directory to path
sys.path.append(str(Path(__file__).parent.parent))

from app.services.simulation.cost_simulation_engine import CostSimulationEngine
from app.services.simulation.monte_carlo_simulator import MonteCarloSimulator
from app.services.simulation.what_if_analyzer import WhatIfAnalyzer
from app.services.simulation.scenario_manager import ScenarioManager


class TestCostSimulationEngine:
    """Test cases for Cost Simulation Engine"""
    
    def setup_method(self):
        """Setup before each test"""
        self.engine = CostSimulationEngine()
    
    def test_run_scenario_with_valid_params(self):
        """Test running simulation with valid parameters"""
        parameters = {
            'demand_mean': 100,
            'demand_std': 20,
            'order_quantity': 500,
            'holding_cost': 25,
            'shortage_cost': 10
        }
        
        result = self.engine.run_scenario(
            product_id=1,
            store_id=1,
            parameters=parameters,
            db=None  # Mock database for testing
        )
        
        assert result is not None
        assert 'total_cost' in result
        assert 'results' in result
        assert 'recommendations' in result
        assert isinstance(result['total_cost'], (int, float))
    
    def test_run_scenario_with_default_params(self):
        """Test running simulation with default parameters"""
        result = self.engine.run_scenario(
            product_id=1,
            store_id=1,
            parameters={},
            db=None
        )
        
        assert result is not None
        assert result['total_cost'] >= 0
    
    def test_simulation_returns_recommendations(self):
        """Test that simulation returns recommendations list"""
        result = self.engine.run_scenario(
            product_id=1,
            store_id=1,
            parameters={'demand_mean': 150},
            db=None
        )
        
        assert 'recommendations' in result
        assert isinstance(result['recommendations'], list)
        assert len(result['recommendations']) > 0


class TestMonteCarloSimulator:
    """Test cases for Monte Carlo Simulator"""
    
    def setup_method(self):
        """Setup before each test"""
        self.simulator = MonteCarloSimulator()
    
    def test_run_simulation_default(self):
        """Test Monte Carlo simulation with default parameters"""
        result = self.simulator.run_simulation()
        
        assert result is not None
        assert 'mean_stockouts' in result
        assert 'std_stockouts' in result
        assert '95_percentile' in result
        assert isinstance(result['mean_stockouts'], (int, float))
    
    def test_run_simulation_custom_iterations(self):
        """Test Monte Carlo simulation with custom iterations"""
        result = self.simulator.run_simulation(n_simulations=500)
        
        assert result is not None
        assert result['mean_stockouts'] >= 0
    
    def test_run_simulation_custom_params(self):
        """Test Monte Carlo simulation with custom demand parameters"""
        result = self.simulator.run_simulation(
            demand_mean=200,
            demand_std=30,
            order_point=250
        )
        
        assert result is not None
        assert 'mean_stockouts' in result
    
    def test_simulation_returns_statistics(self):
        """Test that simulation returns statistical results"""
        result = self.simulator.run_simulation()
        
        # Check that we have proper statistical outputs
        assert result['mean_stockouts'] <= result['95_percentile']
        assert result['std_stockouts'] >= 0


class TestWhatIfAnalyzer:
    """Test cases for What-If Analyzer"""
    
    def setup_method(self):
        """Setup before each test"""
        self.analyzer = WhatIfAnalyzer()
    
    def test_analyze_single_variation(self):
        """Test what-if analysis with single parameter variation"""
        base_params = {
            'demand': 100,
            'lead_time': 7,
            'cost': 50
        }
        
        variations = {
            'demand': [80, 100, 120]
        }
        
        result = self.analyzer.analyze(base_params, variations)
        
        assert result is not None
        assert 'demand' in result
        assert len(result['demand']) == 3
    
    def test_analyze_multiple_variations(self):
        """Test what-if analysis with multiple parameter variations"""
        base_params = {
            'demand': 100,
            'lead_time': 7,
            'cost': 50
        }
        
        variations = {
            'demand': [90, 100, 110],
            'lead_time': [5, 7, 10]
        }
        
        result = self.analyzer.analyze(base_params, variations)
        
        assert result is not None
        assert 'demand' in result
        assert 'lead_time' in result
    
    def test_analyze_returns_impact_values(self):
        """Test that analysis returns impact values for each variation"""
        base_params = {'value': 100}
        variations = {'value': [50, 100, 150]}
        
        result = self.analyzer.analyze(base_params, variations)
        
        for item in result['value']:
            assert 'parameter' in item
            assert 'value' in item
            assert 'impact' in item


class TestScenarioManager:
    """Test cases for Scenario Manager"""
    
    def setup_method(self):
        """Setup before each test"""
        self.manager = ScenarioManager()
    
    def test_create_scenario(self):
        """Test creating a new scenario"""
        result = self.manager.create_scenario(
            name="Test Scenario",
            params={'demand': 100, 'cost': 50}
        )
        
        assert result is not None
        assert 'scenario_id' in result
        assert result['name'] == "Test Scenario"
    
    def test_create_multiple_scenarios(self):
        """Test creating multiple scenarios"""
        self.manager.create_scenario("Scenario 1", {'a': 1})
        self.manager.create_scenario("Scenario 2", {'b': 2})
        
        assert len(self.manager.scenarios) == 2
    
    def test_compare_scenarios(self):
        """Test comparing two scenarios"""
        scenario1 = {'cost': 100, 'service_level': 90}
        scenario2 = {'cost': 80, 'service_level': 95}
        
        result = self.manager.compare_scenarios(scenario1, scenario2)
        
        assert result is not None
        assert 'winner' in result
        assert 'difference' in result
    
    def test_compare_returns_winner(self):
        """Test that comparison returns the better scenario"""
        scenario1 = {'cost': 100}
        scenario2 = {'cost': 80}
        
        result = self.manager.compare_scenarios(scenario1, scenario2)
        
        assert result['winner'] == scenario2
        assert result['difference'] == 20


class TestSimulationEdgeCases:
    """Test edge cases for simulation modules"""
    
    def test_simulation_with_zero_demand(self):
        """Test simulation with zero demand"""
        engine = CostSimulationEngine()
        result = engine.run_scenario(
            product_id=1,
            store_id=1,
            parameters={'demand_mean': 0, 'demand_std': 0},
            db=None
        )
        
        assert result is not None
        assert result['total_cost'] >= 0
    
    def test_simulation_with_negative_params(self):
        """Test simulation with negative parameters (should handle gracefully)"""
        engine = CostSimulationEngine()
        result = engine.run_scenario(
            product_id=1,
            store_id=1,
            parameters={'demand_mean': -50, 'demand_std': -10},
            db=None
        )
        
        # Should not crash - should use default or absolute values
        assert result is not None
    
    def test_monte_carlo_with_zero_iterations(self):
        """Test Monte Carlo with zero iterations"""
        simulator = MonteCarloSimulator()
        result = simulator.run_simulation(n_simulations=0)
        
        assert result is not None
        # Should handle gracefully or return empty results


if __name__ == "__main__":
    # Run tests
    pytest.main([__file__, "-v", "--tb=short"])
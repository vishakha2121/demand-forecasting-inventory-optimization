class ScenarioManager:
    def __init__(self):
        self.scenarios = {}
    
    def create_scenario(self, name, params):
        self.scenarios[name] = params
        return {"scenario_id": len(self.scenarios), "name": name}
    
    def compare_scenarios(self, scenario1, scenario2):
        return {
            "winner": scenario1 if scenario1.get('cost', 0) < scenario2.get('cost', 0) else scenario2,
            "difference": abs(scenario1.get('cost', 0) - scenario2.get('cost', 0))
        }
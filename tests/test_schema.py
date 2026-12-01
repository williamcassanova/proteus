import sys,unittest,json,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
from schema import validate
class SceneTests(unittest.TestCase):
 def test_projects(self):
  for p in (ROOT/'projects').glob('*.json'):
   with self.subTest(project=p.name):validate(json.loads(p.read_text()))
 def test_cycle(self):
  with self.assertRaises(ValueError):validate({'duration':2,'objects':[{'id':'a','type':'group','parent':'a'}]})
 def test_nan(self):
  with self.assertRaises(ValueError):validate({'duration':float('nan'),'objects':[]})
 def test_missing_parent(self):
  with self.assertRaises(ValueError):validate({'duration':2,'objects':[{'id':'a','type':'group','parent':'b'}]})
 def test_group(self):
  validate({'duration':2,'objects':[{'id':'a','type':'group'},{'id':'b','type':'box','parent':'a'}]})
if __name__=='__main__':unittest.main()

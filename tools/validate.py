import json,sys
from schema import validate
validate(json.load(open(sys.argv[1])))
print('PASS scene schema')

"""Optional JSON Schema validation: python -m pip install jsonschema; python validate-structure.py."""
from pathlib import Path
import json
from jsonschema import Draft202012Validator
here=Path(__file__).resolve().parent
schema=json.loads((here/'listening.schema.json').read_text(encoding='utf-8'))
Draft202012Validator.check_schema(schema)
v=Draft202012Validator(schema)
files=sorted((here.parent.parent/'tools/listening-studio/templates').glob('lesson-*.json'))
assert len(files)==15
for file in files:
    v.validate(json.loads(file.read_text(encoding='utf-8')))
    print('PASS',file.name)
print('PASS structural validation: 15/15')

import assert from 'node:assert/strict';
import {methods,methodFor,defaultsFor,evaluateMethod,textbook} from '../site/methods-data.js';
import {weeks,projects} from '../site/course.js';

assert.equal(methods.length,14);
assert.equal(new Set(methods.map(method=>method.id)).size,14);
assert.equal(textbook.edition,'7th edition');
assert.equal(textbook.isbn,'9781260043655');
assert.deepEqual(methods.map(method=>method.project),projects.flatMap(project=>Array(project.end-project.start+1).fill(project.id)));
assert.deepEqual(weeks.map(week=>week.methodId),methods.map(method=>method.id));

for(const method of methods){
 assert.equal(methodFor(method.id),method);
 assert.ok(method.title&&method.claim&&method.chapter&&method.deliverable&&method.case);
 assert.ok(method.chapter.includes('Chapter'));
 assert.ok(method.deliverable.startsWith(`P${method.project}:`));
 assert.equal(method.steps.length,3);
 assert.ok(method.controls.length>=3);
 const defaults=defaultsFor(method),base=evaluateMethod(method.id,defaults),serialized=JSON.stringify(base);
 assert.equal(base.metrics.length,3);
 assert.ok(base.decision&&base.note&&base.visual.type);
 for(const [label,value,unit] of base.metrics){assert.ok(label);assert.ok(typeof value==='string'||Number.isFinite(value));assert.equal(typeof unit,'string');}
 for(const control of method.controls){
  let alternate;
  if(control.type==='range')alternate=defaults[control.key]===control.min?control.max:control.min;
  else if(control.type==='checkbox')alternate=!defaults[control.key];
  else alternate=control.options.find(option=>option.value!==defaults[control.key]).value;
  const changed=evaluateMethod(method.id,{...defaults,[control.key]:alternate});
  assert.notEqual(JSON.stringify(changed),serialized,`${method.id}.${control.key} must visibly change the output`);
 }
}

const critical=evaluateMethod('critical-path',defaultsFor(methodFor('critical-path'))).visual;
assert.equal(critical.total,8);assert.equal(critical.critical,'Chassis');
const test=evaluateMethod('concept-test',defaultsFor(methodFor('concept-test'))).visual;
assert.ok(test.low<test.p&&test.p<test.high);assert.ok(test.low<test.threshold&&test.high>test.threshold);
const robust=evaluateMethod('robust',{clearance:.5,sigma:.1,temperature:.3}).visual;
assert.ok(robust.margin<0);assert.ok(robust.hot<1&&robust.cold<1);
const economics=evaluateMethod('economics',defaultsFor(methodFor('economics'))).visual;
assert.equal(economics.contribution,66.4);assert.equal(economics.breakEven,46);
const review=evaluateMethod('review',{requirement:25,predicted:23,measured:24,repeats:4,userEvidence:true,riskClosed:true});
assert.equal(review.visual.ready,true);

console.log('Passed 14 textbook-supported methods, 58 live controls, project mapping and independent decision checks.');

import {describe,it,expect} from 'vitest';
import {sum,group,csvEscape} from './utils.js';
describe('utils',()=>{
 it('sum',()=>expect(sum([{a:'2'},{a:3},{}],x=>x.a)).toBe(5));
 it('group sorts desc',()=>expect(group([{k:'a',total:1},{k:'b',total:5},{k:'a',total:2}],x=>x.k)).toEqual([['b',5],['a',3]]));
 it('csv escapes quotes',()=>expect(csvEscape('a"b')).toBe('"a""b"'));
});

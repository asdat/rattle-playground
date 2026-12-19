import assert from 'node:assert/strict'
import {check} from './engine.mjs'
import {examples as e} from './examples.mjs'
assert.equal(check(e[0]).tested,128)
assert.equal(check(e[0]).problem,null)
assert.equal(check(e[1]).tested,32896)
assert.equal(check(e[1]).problem,null)
assert.equal(check(e[2]).witness.result,2)
assert.equal(check(e[3]).witness.coins,65535)
assert.equal(check(e[2].replace('ore + 2','ore + 3')).problem,null)
assert.equal(check(e[0].replace('even % 2 ≡ 0','even < 0')).tested,0)
assert.match(check(e[0].replace('even / 2','even / 0')).problem,/zero/)
assert.throws(()=>check(e[1].replaceAll('u8','u16')))
assert.throws(()=>check(e[0]+'; doBadThings()'))
assert.throws(()=>check(e[0].replace('even / 2','window.alert()')))

import test from 'node:test'
import assert from 'node:assert/strict'
import { evaluateMarks } from '../src/utils/examMarks.js'
import { hasContent } from '../src/utils/hasContent.js'

function marks(...values) {
    const form = new FormData()
    const names = ['semOneTheoryMarks', 'semOnePracticalMarks', 'semTwoTheoryMarks', 'semTwoPracticalMarks']
    values.forEach((value, i) => form.set(names[i], value))
    return form
}

test('grade boundaries for all 602 possible totals', () => {
    for (const count of [1, 2]) {
        for (let total = 0; total <= count * 200; total++) {
            const values = Array.from({length: count * 2}, (_, i) => Math.min(100, Math.max(0, total - i * 100)))
            const result = evaluateMarks(marks(...values), count === 2)
            const index = [60, 90, 120, 160, 180].filter(min => total >= min * count).length
            assert.equal(result.grade, ['D', 'C', 'B', 'B+', 'A', 'A+'][index])
            assert.equal(result.performance, ['Disqualified', 'Marginal', 'Satisfactory', 'Good', 'Very Good', 'Excellent'][index])
            assert.equal(result.semesterCount, count)
        }
    }
})

test('reject invalid marks and mismatched semester fields', () => {
    for (const value of ['', ' ', 'abc', '-1', '99.99', '101', '1e2']) {
        assert.ok(evaluateMarks(marks(50, value), false).error)
    }
    assert.ok(evaluateMarks(marks(50, 50), true).error)
    assert.ok(evaluateMarks(marks(50, 50, 0, 0), false).error)
})

test('empty rich text and legacy practical marks', () => {
    assert.equal(hasContent('<p><br>&nbsp;&#160;</p>'), false)
    assert.equal(hasContent('<p>Networking</p>'), true)
    const form = marks(100)
    form.set('semOnePracticalMraks', '0')
    assert.equal(evaluateMarks(form, false).semOnePracticalMarks, 0)
})

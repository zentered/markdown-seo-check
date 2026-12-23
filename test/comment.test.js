import comment from '../src/comment.mjs'

test('comment() should create a github issue comment', () => {
  const actual = comment([
    { file: 'test.md', ok: true },
    {
      file: 'err.md',
      ok: false,
      errors: [
        {
          title: 'testTitle',
          attribute: 'testAttr',
          actual: 10,
          expected: 5
        }
      ]
    }
  ])
  expect(actual).toContain(':white_check_mark:')
  expect(actual).toContain(':small_red_triangle:')
})

test('comment() names an unreadable file without its parse error', () => {
  const actual = comment([
    { file: 'bad.md', ok: false, parseError: 'quoted @text from the file' },
    { file: 'good.md', ok: true }
  ])
  expect(actual).toContain(':x:: bad.md')
  expect(actual).toContain('The frontmatter could not be read')
  expect(actual).not.toContain('quoted @text')
  expect(actual).toContain(':white_check_mark:: good.md')
})

import * as fs from 'fs';
import * as path from 'path';
import assert = require('assert');

describe('YAML comment grammar', () => {
  const grammar = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'syntaxes', 'yaml.tmLanguage.json'), 'utf8'));
  const commentBegin = new RegExp(grammar.repository.comment.begin, 'u');

  it('recognizes comments with tabs after the comment marker', () => {
    for (const line of ['# settings:', '#\tsync_dir:', '#\t\tlocation: path', '\t#\tcomment', 'key: value #\tcomment']) {
      assert.ok(commentBegin.test(line), JSON.stringify(line));
    }
  });

  it('recognizes comments independently of invalid control characters', () => {
    assert.ok(commentBegin.test('#\u0001'));
  });

  it('does not recognize a hash without preceding whitespace in a plain scalar', () => {
    assert.ok(!commentBegin.test('key: value#not-a-comment'));
  });
});

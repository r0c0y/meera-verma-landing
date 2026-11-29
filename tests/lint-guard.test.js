// @vitest-environment node
import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

describe('lint guard', () => {
  const eslint = new ESLint();
  const lint = async (code) => {
    const [result] = await eslint.lintText(code, { filePath: 'src/components/Fixture.jsx' });
    return result.messages.map((m) => m.ruleId);
  };

  it('rejects an inline style on a DOM element', async () => {
    const rules = await lint(
      "export default function F() { return <p style={{ color: 'red' }}>x</p>; }\n",
    );
    expect(rules).toContain('react/forbid-dom-props');
  });

  it('rejects an inline style passed to a component', async () => {
    const rules = await lint(
      "import B from './B.jsx';\nexport default function F() { return <B style={{ margin: 0 }} />; }\n",
    );
    expect(rules).toContain('react/forbid-component-props');
  });

  it('accepts className styling', async () => {
    const rules = await lint(
      'export default function F() { return <p className="text-ink">x</p>; }\n',
    );
    expect(rules).toEqual([]);
  });
});

import { Tokenizer } from '../src/tokenizer.js'; // Import directly
import { Parser } from '../src/parser.js'; // Import directly
import { Compiler } from '../src/compiler.js'; // Import directly

export async function runCompilerTests(assert) {
    const tokenizer = new Tokenizer();
    const parser = new Parser();
    const compiler = new Compiler();
    const sectionId = 'compiler-tests';

    function compileTemplate(template) {
        const tokens = tokenizer.tokenize(template);
        const ast = parser.parse(tokens);
        return compiler.compile(ast);
    }

    // Test 1: Compiles text template
    try {
        const render = compileTemplate('Hello World');
        const result = render({});
        assert.equal(result, 'Hello World', 'Compiles text template');
        displayTestResult(sectionId, { pass: true, message: 'Compiles text template' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Compiles text template',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 2: Compiles variable template
    try {
        const render = compileTemplate('Hello {{name}}');
        const result = render({ name: 'John' });
        assert.equal(result, 'Hello John', 'Compiles variable template');
        displayTestResult(sectionId, { pass: true, message: 'Compiles variable template' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Compiles variable template',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 3: Escapes HTML in variables
    try {
        const render = compileTemplate('{{content}}');
        const result = render({ content: '<script>alert("xss")</script>' });
        assert.equal(result, '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;', 'Escapes HTML in variables');
        displayTestResult(sectionId, { pass: true, message: 'Escapes HTML in variables' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Escapes HTML in variables',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 4: Compiles raw variables without escaping
    try {
        const render = compileTemplate('{{{content}}}');
        const result = render({ content: '<strong>Bold</strong>' });
        assert.equal(result, '<strong>Bold</strong>', 'Compiles raw variables without escaping');
        displayTestResult(sectionId, { pass: true, message: 'Compiles raw variables without escaping' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Compiles raw variables without escaping',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 5: Compiles if directives
    try {
        const render = compileTemplate('{{#if show}}Hello{{/if}}');
        const resultTrue = render({ show: true });
        const resultFalse = render({ show: false });
        assert.equal(resultTrue, 'Hello', 'If directive renders when true');
        assert.equal(resultFalse, '', 'If directive empty when false');
        displayTestResult(sectionId, { pass: true, message: 'Compiles if directives' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Compiles if directives',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 6: Compiles each directives
    try {
        const render = compileTemplate('{{#each items}}<li>{{this}}</li>{{/each}}');
        const result = render({ items: ['a', 'b', 'c'] });
        assert.equal(result, '<li>a</li><li>b</li><li>c</li>', 'Compiles each directives');
        displayTestResult(sectionId, { pass: true, message: 'Compiles each directives' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Compiles each directives',
            actual: error.message,
            expected: 'No error'
        });
    }
}
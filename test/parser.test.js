import { Tokenizer } from '../src/tokenizer.js'; // Import directly
import { Parser, NODE_TYPES } from '../src/parser.js'; // Import directly

export async function runParserTests(assert) {
    const tokenizer = new Tokenizer();
    const parser = new Parser();
    const sectionId = 'parser-tests';

    function parseTemplate(template) {
        const tokens = tokenizer.tokenize(template);
        return parser.parse(tokens);
    }

    // Test 1: Parses text and variables
    try {
        const ast = parseTemplate('Hello {{name}}');
        assert.equal(ast.type, NODE_TYPES.ROOT, 'Root node type');
        assert.equal(ast.children.length, 2, 'Has two children');
        assert.equal(ast.children[0], { type: NODE_TYPES.TEXT, value: 'Hello ' }, 'First child is text');
        assert.equal(ast.children[1], { type: NODE_TYPES.VARIABLE, expression: 'name' }, 'Second child is variable');
        displayTestResult(sectionId, { pass: true, message: 'Parses text and variables' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Parses text and variables',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 2: Parses if directives
    try {
        const ast = parseTemplate('{{#if user}}Hello{{/if}}');
        assert.equal(ast.children.length, 1, 'Has one child');
        assert.equal(ast.children[0], {
            type: NODE_TYPES.IF,
            condition: 'user',
            children: [
                { type: NODE_TYPES.TEXT, value: 'Hello' }
            ]
        }, 'If directive parsed correctly');
        displayTestResult(sectionId, { pass: true, message: 'Parses if directives' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Parses if directives',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 3: Parses each directives
    try {
        const ast = parseTemplate('{{#each items}}{{this}}{{/each}}');
        assert.equal(ast.children.length, 1, 'Has one child');
        assert.equal(ast.children[0], {
            type: NODE_TYPES.EACH,
            items: 'items',
            children: [
                { type: NODE_TYPES.VARIABLE, expression: 'this' }
            ]
        }, 'Each directive parsed correctly');
        displayTestResult(sectionId, { pass: true, message: 'Parses each directives' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Parses each directives',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 4: Throws error for unclosed if
    try {
        const template = '{{#if user}}Hello';
        assert.throws(
            () => parseTemplate(template),
            'Unclosed {{#if}} directive',
            'Throws error for unclosed if'
        );
        displayTestResult(sectionId, assert.details[assert.details.length - 1]);
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Throws error for unclosed if',
            actual: error.message,
            expected: 'Should throw error'
        });
    }

    // Test 5: Throws error for unclosed each
    try {
        const template = '{{#each items}}Hello';
        assert.throws(
            () => parseTemplate(template),
            'Unclosed {{#each}} directive',
            'Throws error for unclosed each'
        );
        displayTestResult(sectionId, assert.details[assert.details.length - 1]);
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Throws error for unclosed each',
            actual: error.message,
            expected: 'Should throw error'
        });
    }
}
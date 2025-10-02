import { Tokenizer, TOKEN_TYPES } from '../src/tokenizer.js';

export async function runTokenizerTests(assert) {
    const tokenizer = new Tokenizer();
    const sectionId = 'tokenizer-tests';

    // Test 1: Tokenizes plain text
    try {
        const template = 'Hello World';
        const tokens = tokenizer.tokenize(template);
        
        assert.equal(tokens, [
            { type: TOKEN_TYPES.TEXT, value: 'Hello World' }
        ], 'Tokenizes plain text');
        displayTestResult(sectionId, assert.details[assert.details.length - 1]);
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Tokenizes plain text',
            actual: error.message,
            expected: 'No error',
            stack: error.stack
        });
    }

    // Test 2: Tokenizes variables
    try {
        const template = 'Hello {{name}}';
        const tokens = tokenizer.tokenize(template);
        
        assert.equal(tokens, [
            { type: TOKEN_TYPES.TEXT, value: 'Hello ' },
            { type: TOKEN_TYPES.VAR, expression: 'name' }
        ], 'Tokenizes variables');
        displayTestResult(sectionId, assert.details[assert.details.length - 1]);
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Tokenizes variables',
            actual: error.message,
            expected: 'No error',
            stack: error.stack
        });
    }

    // Test 3: Tokenizes raw variables
    try {
        const template = 'Hello {{{name}}}';
        const tokens = tokenizer.tokenize(template);
        
        assert.equal(tokens, [
            { type: TOKEN_TYPES.TEXT, value: 'Hello ' },
            { type: TOKEN_TYPES.RAW, expression: 'name' }
        ], 'Tokenizes raw variables');
        displayTestResult(sectionId, assert.details[assert.details.length - 1]);
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Tokenizes raw variables',
            actual: error.message,
            expected: 'No error',
            stack: error.stack
        });
    }

    // Test 4: Tokenizes if directives
    try {
        const template = '{{#if user}}Hello{{/if}}';
        const tokens = tokenizer.tokenize(template);
        
        assert.equal(tokens, [
            { type: TOKEN_TYPES.IF_START, condition: 'user' },
            { type: TOKEN_TYPES.TEXT, value: 'Hello' },
            { type: TOKEN_TYPES.IF_END }
        ], 'Tokenizes if directives');
        displayTestResult(sectionId, assert.details[assert.details.length - 1]);
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Tokenizes if directives',
            actual: error.message,
            expected: 'No error',
            stack: error.stack
        });
    }

    // Test 5: Tokenizes each directives
    try {
        const template = '{{#each items}}<li>{{this}}</li>{{/each}}';
        const tokens = tokenizer.tokenize(template);
        
        assert.equal(tokens, [
            { type: TOKEN_TYPES.EACH_START, items: 'items' },
            { type: TOKEN_TYPES.TEXT, value: '<li>' },
            { type: TOKEN_TYPES.VAR, expression: 'this' },
            { type: TOKEN_TYPES.TEXT, value: '</li>' },
            { type: TOKEN_TYPES.EACH_END }
        ], 'Tokenizes each directives');
        displayTestResult(sectionId, assert.details[assert.details.length - 1]);
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Tokenizes each directives',
            actual: error.message,
            expected: 'No error',
            stack: error.stack
        });
    }

    // Test 6: Throws error for unclosed expression
    try {
        const template = 'Hello {{name';
        tokenizer.tokenize(template);
        displayTestResult(sectionId, {
            pass: false,
            message: 'Throws error for unclosed expression',
            actual: 'No error thrown',
            expected: 'Should throw error about unclosed expression'
        });
    } catch (error) {
        const pass = error.message.includes('Unclosed expression');
        displayTestResult(sectionId, {
            pass,
            message: 'Throws error for unclosed expression',
            actual: error.message,
            expected: 'Should throw error about unclosed expression',
            stack: error.stack
        });
    }
}
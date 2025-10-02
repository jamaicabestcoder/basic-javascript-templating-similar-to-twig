import { TemplatingEngine } from '../src/index.js';

export async function runRendererTests(assert) {
    const engine = new TemplatingEngine();
    const sectionId = 'renderer-tests';

    // Test 1: Renders complete template
    try {
        const template = `
            <h1>{{title}}</h1>
            {{#if user}}
                <p>Hello, {{user.name}}</p>
            {{/if}}
            <ul>
                {{#each items}}
                    <li>{{this}}</li>
                {{/each}}
            </ul>
        `.trim();

        const context = {
            title: 'My Page',
            user: { name: 'John' },
            items: ['Apple', 'Banana', 'Cherry']
        };

        const result = engine.render(template, context);
        
        assert.truthy(result.includes('<h1>My Page</h1>'), 'Contains title');
        assert.truthy(result.includes('<p>Hello, John</p>'), 'Contains user greeting');
        assert.truthy(result.includes('<li>Apple</li>'), 'Contains first item');
        assert.truthy(result.includes('<li>Banana</li>'), 'Contains second item');
        assert.truthy(result.includes('<li>Cherry</li>'), 'Contains third item');
        
        displayTestResult(sectionId, { pass: true, message: 'Renders complete template' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Renders complete template',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 2: Handles missing data gracefully
    try {
        const template = 'Hello {{name}}';
        const result = engine.render(template, {});
        assert.equal(result, 'Hello ', 'Handles missing data gracefully');
        displayTestResult(sectionId, { pass: true, message: 'Handles missing data gracefully' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Handles missing data gracefully',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 3: Throws error for invalid context
    try {
        const template = 'Hello {{name}}';
        assert.throws(
            () => engine.render(template, null),
            'Context must be an object',
            'Throws error for invalid context'
        );
        displayTestResult(sectionId, assert.details[assert.details.length - 1]);
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Throws error for invalid context',
            actual: error.message,
            expected: 'Should throw error'
        });
    }
}
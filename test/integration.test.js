import { TemplatingEngine } from '../src/index.js';

export async function runIntegrationTests(assert) {
    const engine = new TemplatingEngine();
    const sectionId = 'integration-tests';

    // Test 1: Complex nested template
    try {
        const template = `
            <div class="user-profile">
                <h1>{{user.name}}</h1>
                {{#if user.isAdmin}}
                    <div class="admin-badge">Administrator</div>
                {{/if}}
                <div class="posts">
                    <h2>Recent Posts</h2>
                    {{#each user.posts}}
                        <div class="post">
                            <h3>{{this.title}}</h3>
                            <div class="content">{{{this.content}}}</div>
                            <div class="meta">Posted on {{this.date}}</div>
                        </div>
                    {{/each}}
                </div>
            </div>
        `.trim();

        const context = {
            user: {
                name: 'Alice Smith',
                isAdmin: true,
                posts: [
                    {
                        title: 'First Post',
                        content: '<p>This is my <strong>first</strong> post!</p>',
                        date: '2024-01-15'
                    },
                    {
                        title: 'Second Post',
                        content: '<p>Here is another post with <em>formatting</em>.</p>',
                        date: '2024-01-16'
                    }
                ]
            }
        };

        const result = engine.render(template, context);
        
        // Verify key elements
        assert.truthy(result.includes('<h1>Alice Smith</h1>'), 'Contains user name');
        assert.truthy(result.includes('admin-badge'), 'Contains admin badge');
        assert.truthy(result.includes('First Post'), 'Contains first post title');
        assert.truthy(result.includes('Second Post'), 'Contains second post title');
        assert.truthy(result.includes('<strong>first</strong>'), 'Preserves raw HTML in content');
        assert.truthy(result.includes('<em>formatting</em>'), 'Preserves raw HTML in second content');
        
        displayTestResult(sectionId, { pass: true, message: 'Complex nested template' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Complex nested template',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 2: Security - HTML escaping
    try {
        const template = `
            <div>
                Escaped: {{malicious}}
                Raw: {{{malicious}}}
            </div>
        `.trim();

        const context = {
            malicious: '<script>alert("xss")</script>'
        };

        const result = engine.render(template, context);
        
        assert.truthy(result.includes('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'), 'Escapes HTML in variables');
        assert.truthy(result.includes('<script>alert("xss")</script>'), 'Preserves raw HTML in raw variables');
        
        displayTestResult(sectionId, { pass: true, message: 'Security - HTML escaping' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Security - HTML escaping',
            actual: error.message,
            expected: 'No error'
        });
    }

    // Test 3: Empty arrays and false conditions
    try {
        const template = `
            {{#if user}}
                User exists
            {{/if}}
            {{#each items}}
                Item: {{this}}
            {{/each}}
        `.trim();

        const context = {
            user: false,
            items: []
        };

        const result = engine.render(template, context).trim();
        assert.equal(result, '', 'Handles empty arrays and false conditions');
        displayTestResult(sectionId, { pass: true, message: 'Empty arrays and false conditions' });
    } catch (error) {
        displayTestResult(sectionId, {
            pass: false,
            message: 'Empty arrays and false conditions',
            actual: error.message,
            expected: 'No error'
        });
    }
}
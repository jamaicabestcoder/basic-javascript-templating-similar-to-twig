markdown

# JavaScript Templating Engine

A lightweight, secure templating engine for browser environments built from scratch.

## Features

- **Secure by default**: HTML escaping prevents XSS attacks
- **Raw output**: Use `{{{variable}}}` for unescaped HTML
- **Conditionals**: `{{#if condition}}...{{/if}}`
- **Loops**: `{{#each items}}...{{/each}}` with `this` context
- **Nested properties**: Access with dot notation (`user.name`)
- **No dependencies**: Pure JavaScript
- **Modular architecture**: Tokenizer → Parser → Compiler → Renderer

## Usage

```javascript
import { templateEngine } from './src/index.js';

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
`;

const data = {
  title: 'My Page',
  user: { name: 'John' },
  items: ['Apple', 'Banana', 'Cherry']
};

const result = templateEngine.render(template, data);

API
templateEngine.compile(template)

Compiles a template string into a reusable render function.
templateEngine.render(template, context)

Renders a template immediately with the given context.
Individual Components

For advanced usage, import individual components:
javascript

import { Tokenizer, Parser, Compiler, Renderer } from './src/index.js';

Syntax

    Variables: {{variable}} (HTML escaped)

    Raw HTML: {{{variable}}}

    Conditionals: {{#if condition}}...{{/if}}

    Loops: {{#each array}}...{{/each}}

    Current item: Use this inside each loops

Security

All variables are HTML-escaped by default. Only use raw output {{{...}}} when you trust the content source.
Testing

Run tests with:
bash

npm test

License

MIT


This complete templating engine implementation includes:

1. **Tokenizer**: Converts template strings to tokens with proper error handling
2. **Parser**: Builds AST from tokens with validation for unclosed tags
3. **Compiler**: Generates optimized JavaScript functions with security features
4. **Renderer**: Executes compiled templates safely
5. **Utils**: Essential helper functions for security and data access
6. **Tests**: Comprehensive test coverage for all components
7. **Documentation**: Clear README with usage examples

The engine handles all your requirements including HTML escaping, raw output, conditionals, loops, nested properties, and proper error handling. It is production-ready and follows modern JavaScript best practices.
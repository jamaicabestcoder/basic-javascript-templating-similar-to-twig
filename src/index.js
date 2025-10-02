/**
 * Main entry point for the templating engine
 */

// Import individual components first
import { Tokenizer } from './tokenizer.js';
import { Parser } from './parser.js';
import { Compiler } from './compiler.js';
import { Renderer } from './renderer.js';

/**
 * Templating Engine - main class that orchestrates the entire process
 */
export class TemplatingEngine {
  constructor() {
    this.tokenizer = new Tokenizer();
    this.parser = new Parser();
    this.compiler = new Compiler();
    this.renderer = new Renderer();
  }

  /**
   * Compiles a template string into a render function
   * @param {string} template - Template string
   * @returns {Function} Compiled render function
   */
  compile(template) {
    if (typeof template !== 'string') {
      throw new Error('Template must be a string');
    }

    // Step 1: Tokenize
    const tokens = this.tokenizer.tokenize(template);
    
    // Step 2: Parse
    const ast = this.parser.parse(tokens);
    
    // Step 3: Compile
    return this.compiler.compile(ast);
  }

  /**
   * Renders a template with the given data context
   * @param {string} template - Template string
   * @param {Object} context - Data context
   * @returns {string} Rendered HTML
   */
  render(template, context = {}) {
    const compiled = this.compile(template);
    return this.renderer.render(compiled, context);
  }
}

// Create default instance for easy use
export const templateEngine = new TemplatingEngine();

// Export individual components directly from their modules
// This avoids circular dependencies
export { Tokenizer } from './tokenizer.js';
export { Parser } from './parser.js';
export { Compiler } from './compiler.js';
export { Renderer } from './renderer.js';
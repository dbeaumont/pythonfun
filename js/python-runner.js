/* ============================================
   PythonFun - Python Code Runner (Brython)
   ============================================
   Executes Python code in the browser using Brython.
   Falls back to pattern-matching validation if Brython
   is not available.
   ============================================ */

class PythonRunner {
    constructor() {
        this.ready = false;
        this.outputBuffer = [];
        this.inputQueue = [];
        this.inputResolve = null;
    }

    /**
     * Initialize Brython if not already loaded
     */
    async init() {
        if (this.ready) return true;
        if (typeof __BRYTHON__ !== 'undefined') {
            this.ready = true;
            return true;
        }
        return false;
    }

    /**
     * Run Python code and capture output
     * Uses a simulated Python interpreter for basic operations
     */
    run(code, inputs = []) {
        this.outputBuffer = [];
        this.inputQueue = [...inputs];

        try {
            // Use our mini Python interpreter
            const result = this.interpret(code);
            return {
                success: true,
                output: this.outputBuffer.join('\n'),
                error: null
            };
        } catch (e) {
            return {
                success: false,
                output: this.outputBuffer.join('\n'),
                error: e.message
            };
        }
    }

    /**
     * Mini Python interpreter for common operations
     * Supports: print, variables, basic math, strings, lists,
     * if/elif/else, for, while, functions, classes, f-strings
     */
    interpret(code) {
        const env = {
            __builtins__: {
                print: (...args) => {
                    const line = args.map(a => this.pythonStr(a)).join(' ');
                    this.outputBuffer.push(line);
                },
                input: (prompt = '') => {
                    if (prompt) this.outputBuffer.push(prompt);
                    if (this.inputQueue.length > 0) {
                        const val = this.inputQueue.shift();
                        this.outputBuffer.push(val);
                        return val;
                    }
                    return '';
                },
                len: (obj) => {
                    if (Array.isArray(obj)) return obj.length;
                    if (typeof obj === 'string') return obj.length;
                    if (obj && typeof obj === 'object') return Object.keys(obj).length;
                    return 0;
                },
                range: (...args) => {
                    let start = 0, stop, step = 1;
                    if (args.length === 1) { stop = args[0]; }
                    else if (args.length === 2) { start = args[0]; stop = args[1]; }
                    else { start = args[0]; stop = args[1]; step = args[2]; }
                    const result = [];
                    if (step > 0) {
                        for (let i = start; i < stop; i += step) result.push(i);
                    } else {
                        for (let i = start; i > stop; i += step) result.push(i);
                    }
                    return result;
                },
                int: (val) => parseInt(val, 10) || 0,
                float: (val) => parseFloat(val) || 0.0,
                str: (val) => String(val),
                bool: (val) => Boolean(val),
                type: (val) => {
                    if (val === null || val === undefined) return "<class 'NoneType'>";
                    if (typeof val === 'number') return Number.isInteger(val) ? "<class 'int'>" : "<class 'float'>";
                    if (typeof val === 'string') return "<class 'str'>";
                    if (typeof val === 'boolean') return "<class 'bool'>";
                    if (Array.isArray(val)) return "<class 'list'>";
                    if (val && val.__class__) return `<class '${val.__class__}'>`;
                    return "<class 'object'>";
                },
                abs: Math.abs,
                max: (...args) => args.length === 1 && Array.isArray(args[0]) ? Math.max(...args[0]) : Math.max(...args),
                min: (...args) => args.length === 1 && Array.isArray(args[0]) ? Math.min(...args[0]) : Math.min(...args),
                sum: (arr) => arr.reduce((a, b) => a + b, 0),
                sorted: (arr) => [...arr].sort((a, b) => a - b),
                reversed: (arr) => [...arr].reverse(),
                enumerate: (arr) => arr.map((v, i) => [i, v]),
                zip: (...arrays) => arrays[0].map((_, i) => arrays.map(arr => arr[i])),
                isinstance: (obj, cls) => true,
                round: (num, digits = 0) => {
                    const factor = Math.pow(10, digits);
                    return Math.round(num * factor) / factor;
                },
                pow: Math.pow,
            },
            __vars__: {}
        };

        // Execute line by line with basic parsing
        this.executeBlock(code, env);
    }

    /**
     * Execute a block of Python code
     */
    executeBlock(code, env, depth = 0) {
        if (depth > 50) throw new Error("RecursionError: profondeur maximale de récursion dépassée");

        const lines = code.split('\n');
        let i = 0;

        while (i < lines.length) {
            const line = lines[i];
            const trimmed = line.trim();

            // Skip empty lines and comments
            if (!trimmed || trimmed.startsWith('#')) {
                i++;
                continue;
            }

            // --- print(...) ---
            const printMatch = trimmed.match(/^print\s*\((.*)\)$/s);
            if (printMatch) {
                const args = this.evalExpression(printMatch[1], env);
                if (Array.isArray(args) && args.__isArgList) {
                    env.__builtins__.print(...args);
                } else {
                    env.__builtins__.print(args);
                }
                i++;
                continue;
            }

            // --- Variable assignment: x = expr ---
            const assignMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
            if (assignMatch && !trimmed.startsWith('def ') && !trimmed.startsWith('class ') && !trimmed.startsWith('if ') && !trimmed.startsWith('for ') && !trimmed.startsWith('while ')) {
                const varName = assignMatch[1];
                const value = this.evalExpression(assignMatch[2], env);
                env.__vars__[varName] = value;
                i++;
                continue;
            }

            // --- Augmented assignment: x += expr, x -= expr, etc. ---
            const augAssignMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=|\/\/=|%=|\*\*=)\s*(.+)$/);
            if (augAssignMatch) {
                const varName = augAssignMatch[1];
                const op = augAssignMatch[2];
                const value = this.evalExpression(augAssignMatch[3], env);
                const current = env.__vars__[varName];
                switch (op) {
                    case '+=': env.__vars__[varName] = current + value; break;
                    case '-=': env.__vars__[varName] = current - value; break;
                    case '*=': env.__vars__[varName] = current * value; break;
                    case '/=': env.__vars__[varName] = current / value; break;
                    case '//=': env.__vars__[varName] = Math.floor(current / value); break;
                    case '%=': env.__vars__[varName] = current % value; break;
                    case '**=': env.__vars__[varName] = Math.pow(current, value); break;
                }
                i++;
                continue;
            }

            // --- for loop ---
            if (trimmed.startsWith('for ') && trimmed.endsWith(':')) {
                const forMatch = trimmed.match(/^for\s+(\w+)\s+in\s+(.+):$/);
                if (forMatch) {
                    const varName = forMatch[1];
                    const iterable = this.evalExpression(forMatch[2], env);
                    const body = this.getBlock(lines, i + 1);
                    const items = Array.isArray(iterable) ? iterable : [];
                    for (const item of items) {
                        env.__vars__[varName] = item;
                        this.executeBlock(body, env, depth + 1);
                    }
                    i += 1 + body.split('\n').length;
                    continue;
                }
            }

            // --- while loop ---
            if (trimmed.startsWith('while ') && trimmed.endsWith(':')) {
                const condStr = trimmed.slice(6, -1).trim();
                const body = this.getBlock(lines, i + 1);
                let guard = 0;
                while (this.evalCondition(condStr, env) && guard < 10000) {
                    this.executeBlock(body, env, depth + 1);
                    guard++;
                }
                i += 1 + body.split('\n').length;
                continue;
            }

            // --- if / elif / else ---
            if (trimmed.startsWith('if ') && trimmed.endsWith(':')) {
                const result = this.handleIfBlock(lines, i, env, depth);
                i = result.nextLine;
                continue;
            }

            // --- def function ---
            if (trimmed.startsWith('def ') && trimmed.endsWith(':')) {
                const defMatch = trimmed.match(/^def\s+(\w+)\s*\(([^)]*)\):$/);
                if (defMatch) {
                    const funcName = defMatch[1];
                    const params = defMatch[2].split(',').map(p => p.trim()).filter(p => p);
                    const body = this.getBlock(lines, i + 1);
                    env.__vars__[funcName] = (...args) => {
                        const localEnv = {
                            __builtins__: env.__builtins__,
                            __vars__: { ...env.__vars__ }
                        };
                        params.forEach((p, idx) => {
                            const parts = p.split('=');
                            const pName = parts[0].trim();
                            localEnv.__vars__[pName] = idx < args.length ? args[idx] : this.evalExpression(parts[1]?.trim(), env);
                        });
                        try {
                            this.executeBlock(body, localEnv, depth + 1);
                            // Copy modified global vars back
                            return localEnv.__returnValue;
                        } catch (e) {
                            if (e.__isReturn) return e.value;
                            throw e;
                        }
                    };
                    i += 1 + body.split('\n').length;
                    continue;
                }
            }

            // --- return ---
            if (trimmed.startsWith('return')) {
                const retExpr = trimmed.slice(6).trim();
                const retVal = retExpr ? this.evalExpression(retExpr, env) : undefined;
                const err = new Error('return');
                err.__isReturn = true;
                err.value = retVal;
                throw err;
            }

            // --- class definition ---
            if (trimmed.startsWith('class ') && trimmed.endsWith(':')) {
                const classMatch = trimmed.match(/^class\s+(\w+)(?:\((\w+)\))?:$/);
                if (classMatch) {
                    const className = classMatch[1];
                    const parentName = classMatch[2];
                    const body = this.getBlock(lines, i + 1);
                    env.__vars__[className] = this.createClass(className, parentName, body, env, depth);
                    i += 1 + body.split('\n').length;
                    continue;
                }
            }

            // --- try/except ---
            if (trimmed === 'try:') {
                const tryResult = this.handleTryBlock(lines, i, env, depth);
                i = tryResult.nextLine;
                continue;
            }

            // --- Generic expression (function call, method call, etc.) ---
            try {
                this.evalExpression(trimmed, env);
            } catch (e) {
                if (e.__isReturn) throw e;
                // Silently ignore unknown statements
            }
            i++;
        }
    }

    /**
     * Get indented block starting from line index
     */
    getBlock(lines, startIdx) {
        const blockLines = [];
        const baseIndent = this.getIndent(lines[startIdx] || '');
        if (baseIndent === 0 && (lines[startIdx] || '').trim() === '') return '';

        for (let i = startIdx; i < lines.length; i++) {
            const line = lines[i];
            if (line.trim() === '') {
                blockLines.push(line);
                continue;
            }
            const indent = this.getIndent(line);
            if (indent >= baseIndent && baseIndent > 0) {
                // Remove one level of indentation
                blockLines.push(line.slice(baseIndent));
            } else if (indent >= baseIndent) {
                blockLines.push(line);
            } else {
                break;
            }
        }

        // Remove trailing empty lines
        while (blockLines.length > 0 && blockLines[blockLines.length - 1].trim() === '') {
            blockLines.pop();
        }

        return blockLines.join('\n');
    }

    getIndent(line) {
        const match = line.match(/^(\s*)/);
        return match ? match[1].length : 0;
    }

    /**
     * Handle if/elif/else blocks
     */
    handleIfBlock(lines, startIdx, env, depth) {
        let i = startIdx;
        const trimmed = lines[i].trim();
        const condStr = trimmed.slice(3, -1).trim();
        const body = this.getBlock(lines, i + 1);
        const bodyLines = body.split('\n').length;
        i += 1 + bodyLines;

        let executed = false;

        if (this.evalCondition(condStr, env)) {
            this.executeBlock(body, env, depth + 1);
            executed = true;
        }

        // Handle elif and else
        while (i < lines.length) {
            const nextTrimmed = (lines[i] || '').trim();
            if (nextTrimmed.startsWith('elif ') && nextTrimmed.endsWith(':')) {
                const elifCond = nextTrimmed.slice(5, -1).trim();
                const elifBody = this.getBlock(lines, i + 1);
                const elifLines = elifBody.split('\n').length;
                if (!executed && this.evalCondition(elifCond, env)) {
                    this.executeBlock(elifBody, env, depth + 1);
                    executed = true;
                }
                i += 1 + elifLines;
            } else if (nextTrimmed === 'else:') {
                const elseBody = this.getBlock(lines, i + 1);
                const elseLines = elseBody.split('\n').length;
                if (!executed) {
                    this.executeBlock(elseBody, env, depth + 1);
                }
                i += 1 + elseLines;
                break;
            } else {
                break;
            }
        }

        return { nextLine: i };
    }

    /**
     * Handle try/except blocks
     */
    handleTryBlock(lines, startIdx, env, depth) {
        let i = startIdx;
        const tryBody = this.getBlock(lines, i + 1);
        const tryLines = tryBody.split('\n').length;
        i += 1 + tryLines;

        let error = null;
        try {
            this.executeBlock(tryBody, env, depth + 1);
        } catch (e) {
            if (e.__isReturn) throw e;
            error = e;
        }

        // Handle except
        while (i < lines.length) {
            const nextTrimmed = (lines[i] || '').trim();
            if (nextTrimmed.startsWith('except') && nextTrimmed.endsWith(':')) {
                const exceptBody = this.getBlock(lines, i + 1);
                const exceptLines = exceptBody.split('\n').length;
                if (error) {
                    this.executeBlock(exceptBody, env, depth + 1);
                    error = null;
                }
                i += 1 + exceptLines;
            } else if (nextTrimmed === 'finally:') {
                const finallyBody = this.getBlock(lines, i + 1);
                const finallyLines = finallyBody.split('\n').length;
                this.executeBlock(finallyBody, env, depth + 1);
                i += 1 + finallyLines;
                break;
            } else {
                break;
            }
        }

        if (error) throw error;
        return { nextLine: i };
    }

    /**
     * Evaluate a condition string
     */
    evalCondition(condStr, env) {
        return Boolean(this.evalExpression(condStr, env));
    }

    /**
     * Evaluate a Python expression and return the result
     */
    evalExpression(expr, env) {
        if (expr === undefined || expr === null) return undefined;
        expr = expr.trim();

        // None, True, False
        if (expr === 'None') return null;
        if (expr === 'True') return true;
        if (expr === 'False') return false;

        // Number
        if (/^-?\d+$/.test(expr)) return parseInt(expr, 10);
        if (/^-?\d+\.\d+$/.test(expr)) return parseFloat(expr);

        // String literals
        if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) {
            return expr.slice(1, -1);
        }

        // f-string
        if ((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) {
            const template = expr.slice(2, -1);
            return template.replace(/\{([^}]+)\}/g, (_, ex) => {
                return this.pythonStr(this.evalExpression(ex.trim(), env));
            });
        }

        // Triple-quoted strings
        if (expr.startsWith('"""') && expr.endsWith('"""')) return expr.slice(3, -3);
        if (expr.startsWith("'''") && expr.endsWith("'''")) return expr.slice(3, -3);

        // List literal
        if (expr.startsWith('[') && expr.endsWith(']')) {
            const inner = expr.slice(1, -1).trim();
            if (!inner) return [];
            // List comprehension: [expr for x in iterable]
            const compMatch = inner.match(/^(.+)\s+for\s+(\w+)\s+in\s+(.+?)(?:\s+if\s+(.+))?$/);
            if (compMatch) {
                const itemExpr = compMatch[1].trim();
                const varName = compMatch[2];
                const iterExpr = compMatch[3].trim();
                const filterExpr = compMatch[4]?.trim();
                const iterable = this.evalExpression(iterExpr, env);
                const result = [];
                for (const item of iterable) {
                    env.__vars__[varName] = item;
                    if (!filterExpr || this.evalCondition(filterExpr, env)) {
                        result.push(this.evalExpression(itemExpr, env));
                    }
                }
                return result;
            }
            return this.splitArgs(inner).map(item => this.evalExpression(item.trim(), env));
        }

        // Dict literal
        if (expr.startsWith('{') && expr.endsWith('}')) {
            const inner = expr.slice(1, -1).trim();
            if (!inner) return {};
            const dict = {};
            const pairs = this.splitArgs(inner);
            for (const pair of pairs) {
                const colonIdx = pair.indexOf(':');
                if (colonIdx !== -1) {
                    const key = this.evalExpression(pair.slice(0, colonIdx).trim(), env);
                    const val = this.evalExpression(pair.slice(colonIdx + 1).trim(), env);
                    dict[key] = val;
                }
            }
            return dict;
        }

        // Tuple literal
        if (expr.startsWith('(') && expr.endsWith(')') && expr.includes(',')) {
            const inner = expr.slice(1, -1).trim();
            return this.splitArgs(inner).map(item => this.evalExpression(item.trim(), env));
        }

        // not operator
        if (expr.startsWith('not ')) {
            return !this.evalCondition(expr.slice(4), env);
        }

        // and / or operators
        const andIdx = this.findOperator(expr, ' and ');
        if (andIdx !== -1) {
            const left = this.evalExpression(expr.slice(0, andIdx), env);
            const right = this.evalExpression(expr.slice(andIdx + 5), env);
            return left && right;
        }
        const orIdx = this.findOperator(expr, ' or ');
        if (orIdx !== -1) {
            const left = this.evalExpression(expr.slice(0, orIdx), env);
            const right = this.evalExpression(expr.slice(orIdx + 4), env);
            return left || right;
        }

        // in operator
        const inIdx = this.findOperator(expr, ' in ');
        if (inIdx !== -1 && !expr.includes(' for ')) {
            const left = this.evalExpression(expr.slice(0, inIdx), env);
            const right = this.evalExpression(expr.slice(inIdx + 4), env);
            if (Array.isArray(right)) return right.includes(left);
            if (typeof right === 'string') return right.includes(left);
            if (right && typeof right === 'object') return left in right;
            return false;
        }

        // not in operator
        const notInIdx = this.findOperator(expr, ' not in ');
        if (notInIdx !== -1) {
            const left = this.evalExpression(expr.slice(0, notInIdx), env);
            const right = this.evalExpression(expr.slice(notInIdx + 8), env);
            if (Array.isArray(right)) return !right.includes(left);
            if (typeof right === 'string') return !right.includes(left);
            return true;
        }

        // Comparison operators
        const comparisons = ['==', '!=', '>=', '<=', '>', '<'];
        for (const op of comparisons) {
            const idx = this.findOperator(expr, op);
            if (idx !== -1) {
                const left = this.evalExpression(expr.slice(0, idx), env);
                const right = this.evalExpression(expr.slice(idx + op.length), env);
                switch (op) {
                    case '==': return left === right || left == right;
                    case '!=': return left !== right;
                    case '>=': return left >= right;
                    case '<=': return left <= right;
                    case '>': return left > right;
                    case '<': return left < right;
                }
            }
        }

        // Arithmetic: + - * / // % **
        // Handle + and - (lowest precedence arithmetic)
        for (const op of ['+', '-']) {
            const idx = this.findArithOperator(expr, op);
            if (idx !== -1) {
                const left = this.evalExpression(expr.slice(0, idx), env);
                const right = this.evalExpression(expr.slice(idx + 1), env);
                if (op === '+') {
                    if (typeof left === 'string' || typeof right === 'string') return String(left) + String(right);
                    if (Array.isArray(left) && Array.isArray(right)) return [...left, ...right];
                    return left + right;
                }
                return left - right;
            }
        }

        // Handle * / // %
        const mulDivOps = ['//', '**', '*', '/', '%'];
        for (const op of mulDivOps) {
            const idx = this.findArithOperator(expr, op);
            if (idx !== -1) {
                const left = this.evalExpression(expr.slice(0, idx), env);
                const right = this.evalExpression(expr.slice(idx + op.length), env);
                switch (op) {
                    case '**': return Math.pow(left, right);
                    case '//': return Math.floor(left / right);
                    case '*':
                        if (typeof left === 'string') return left.repeat(right);
                        if (typeof right === 'string') return right.repeat(left);
                        return left * right;
                    case '/': return left / right;
                    case '%': return left % right;
                }
            }
        }

        // Parenthesized expression
        if (expr.startsWith('(') && expr.endsWith(')') && !expr.includes(',')) {
            return this.evalExpression(expr.slice(1, -1), env);
        }

        // Built-in function calls
        const funcCallMatch = expr.match(/^(\w+)\s*\((.*)\)$/s);
        if (funcCallMatch) {
            const funcName = funcCallMatch[1];
            const argsStr = funcCallMatch[2].trim();

            // Check builtins first
            if (env.__builtins__[funcName]) {
                const args = argsStr ? this.splitArgs(argsStr).map(a => this.evalExpression(a.trim(), env)) : [];
                return env.__builtins__[funcName](...args);
            }

            // Check user-defined functions
            if (env.__vars__[funcName] && typeof env.__vars__[funcName] === 'function') {
                const args = argsStr ? this.splitArgs(argsStr).map(a => this.evalExpression(a.trim(), env)) : [];
                return env.__vars__[funcName](...args);
            }

            // Check if it's a class (constructor call)
            if (env.__vars__[funcName] && env.__vars__[funcName].__isClass) {
                const cls = env.__vars__[funcName];
                const args = argsStr ? this.splitArgs(argsStr).map(a => this.evalExpression(a.trim(), env)) : [];
                return this.instantiateClass(cls, args, env);
            }
        }

        // Method calls: obj.method(args)
        const methodMatch = expr.match(/^(.+?)\.(\w+)\s*\((.*)\)$/s);
        if (methodMatch) {
            const obj = this.evalExpression(methodMatch[1], env);
            const method = methodMatch[2];
            const argsStr = methodMatch[3].trim();
            const args = argsStr ? this.splitArgs(argsStr).map(a => this.evalExpression(a.trim(), env)) : [];

            // String methods
            if (typeof obj === 'string') {
                switch (method) {
                    case 'upper': return obj.toUpperCase();
                    case 'lower': return obj.toLowerCase();
                    case 'strip': return obj.trim();
                    case 'lstrip': return obj.trimStart();
                    case 'rstrip': return obj.trimEnd();
                    case 'split': return args.length ? obj.split(args[0]) : obj.split(/\s+/);
                    case 'join': return args[0].join(obj);
                    case 'replace': return obj.replace(new RegExp(this.escapeRegex(args[0]), 'g'), args[1]);
                    case 'find': return obj.indexOf(args[0]);
                    case 'count': return (obj.match(new RegExp(this.escapeRegex(args[0]), 'g')) || []).length;
                    case 'startswith': return obj.startsWith(args[0]);
                    case 'endswith': return obj.endsWith(args[0]);
                    case 'capitalize': return obj.charAt(0).toUpperCase() + obj.slice(1).toLowerCase();
                    case 'title': return obj.replace(/\b\w/g, c => c.toUpperCase());
                    case 'isdigit': return /^\d+$/.test(obj);
                    case 'isalpha': return /^[a-zA-Z]+$/.test(obj);
                    case 'format': return obj.replace(/\{(\d*)\}/g, (_, idx) => idx ? args[parseInt(idx)] : args.shift());
                }
            }

            // List methods
            if (Array.isArray(obj)) {
                switch (method) {
                    case 'append': obj.push(args[0]); return null;
                    case 'extend': obj.push(...args[0]); return null;
                    case 'insert': obj.splice(args[0], 0, args[1]); return null;
                    case 'remove': { const idx = obj.indexOf(args[0]); if (idx !== -1) obj.splice(idx, 1); return null; }
                    case 'pop': return args.length ? obj.splice(args[0], 1)[0] : obj.pop();
                    case 'index': return obj.indexOf(args[0]);
                    case 'count': return obj.filter(x => x === args[0]).length;
                    case 'sort': obj.sort((a, b) => a - b); return null;
                    case 'reverse': obj.reverse(); return null;
                    case 'copy': return [...obj];
                    case 'clear': obj.length = 0; return null;
                }
            }

            // Dict methods
            if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
                switch (method) {
                    case 'keys': return Object.keys(obj);
                    case 'values': return Object.values(obj);
                    case 'items': return Object.entries(obj);
                    case 'get': return obj[args[0]] !== undefined ? obj[args[0]] : (args[1] || null);
                    case 'pop': { const val = obj[args[0]]; delete obj[args[0]]; return val !== undefined ? val : args[1]; }
                    case 'update': Object.assign(obj, args[0]); return null;
                    case 'clear': for (const k in obj) delete obj[k]; return null;
                }
            }

            // Object method call (user-defined class)
            if (obj && obj.__methods__ && obj.__methods__[method]) {
                return obj.__methods__[method](obj, ...args);
            }

            throw new Error(`AttributeError: '${typeof obj}' n'a pas d'attribut '${method}'`);
        }

        // Property access: obj.attr
        const propMatch = expr.match(/^(.+?)\.(\w+)$/);
        if (propMatch) {
            const obj = this.evalExpression(propMatch[1], env);
            const attr = propMatch[2];
            if (obj && typeof obj === 'object' && attr in obj) return obj[attr];
            if (obj && obj.__attrs__ && attr in obj.__attrs__) return obj.__attrs__[attr];
            return undefined;
        }

        // Index access: obj[key]
        const indexMatch = expr.match(/^(.+?)\[(.+)\]$/);
        if (indexMatch) {
            const obj = this.evalExpression(indexMatch[1], env);
            const key = this.evalExpression(indexMatch[2], env);
            // Slice
            if (indexMatch[2].includes(':')) {
                const parts = indexMatch[2].split(':').map(p => p.trim() ? this.evalExpression(p.trim(), env) : null);
                const start = parts[0] ?? 0;
                const end = parts[1] ?? (Array.isArray(obj) ? obj.length : obj.length);
                return Array.isArray(obj) ? obj.slice(start, end) : obj.slice(start, end);
            }
            if (Array.isArray(obj)) return key < 0 ? obj[obj.length + key] : obj[key];
            return obj[key];
        }

        // Variable lookup
        if (/^[a-zA-Z_]\w*$/.test(expr)) {
            if (expr in env.__vars__) return env.__vars__[expr];
            if (expr in env.__builtins__) return env.__builtins__[expr];
            throw new Error(`NameError: le nom '${expr}' n'est pas défini`);
        }

        // Comma-separated expression list (for print args)
        if (expr.includes(',')) {
            const args = this.splitArgs(expr).map(a => this.evalExpression(a.trim(), env));
            args.__isArgList = true;
            return args;
        }

        return expr;
    }

    /**
     * Find operator position, respecting brackets and strings
     */
    findOperator(expr, op) {
        let depth = 0;
        let inStr = false;
        let strChar = '';

        for (let i = 0; i < expr.length - op.length + 1; i++) {
            const ch = expr[i];
            if (inStr) {
                if (ch === '\\') { i++; continue; }
                if (ch === strChar) inStr = false;
                continue;
            }
            if (ch === '"' || ch === "'") { inStr = true; strChar = ch; continue; }
            if (ch === '(' || ch === '[' || ch === '{') { depth++; continue; }
            if (ch === ')' || ch === ']' || ch === '}') { depth--; continue; }
            if (depth === 0 && expr.slice(i, i + op.length) === op) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Find arithmetic operator, scanning right to left for correct precedence
     */
    findArithOperator(expr, op) {
        let depth = 0;
        let inStr = false;
        let strChar = '';

        for (let i = expr.length - 1; i >= 1; i--) {
            const ch = expr[i];
            // Reverse string tracking is tricky, simplified approach
            if (ch === ')' || ch === ']' || ch === '}') { depth++; continue; }
            if (ch === '(' || ch === '[' || ch === '{') { depth--; continue; }
            if (depth > 0) continue;

            if (op.length === 1) {
                if (ch === op && expr[i-1] !== op && expr[i+1] !== op && expr[i-1] !== '*' && expr[i-1] !== '/') {
                    // Check we're not in a string
                    if (!this.isInString(expr, i)) return i;
                }
            } else {
                if (expr.slice(i, i + op.length) === op) {
                    if (!this.isInString(expr, i)) return i;
                }
            }
        }
        return -1;
    }

    isInString(expr, pos) {
        let inStr = false;
        let strChar = '';
        for (let i = 0; i < pos; i++) {
            const ch = expr[i];
            if (inStr) {
                if (ch === '\\') { i++; continue; }
                if (ch === strChar) inStr = false;
            } else {
                if (ch === '"' || ch === "'") { inStr = true; strChar = ch; }
            }
        }
        return inStr;
    }

    /**
     * Split arguments respecting brackets and strings
     */
    splitArgs(str) {
        const args = [];
        let depth = 0;
        let inStr = false;
        let strChar = '';
        let current = '';

        for (let i = 0; i < str.length; i++) {
            const ch = str[i];
            if (inStr) {
                current += ch;
                if (ch === '\\') { current += str[++i] || ''; continue; }
                if (ch === strChar) inStr = false;
                continue;
            }
            if (ch === '"' || ch === "'") { inStr = true; strChar = ch; current += ch; continue; }
            if (ch === '(' || ch === '[' || ch === '{') { depth++; current += ch; continue; }
            if (ch === ')' || ch === ']' || ch === '}') { depth--; current += ch; continue; }
            if (ch === ',' && depth === 0) {
                args.push(current);
                current = '';
                continue;
            }
            current += ch;
        }
        if (current.trim()) args.push(current);
        return args;
    }

    /**
     * Create a class definition
     */
    createClass(name, parentName, body, env, depth) {
        const cls = {
            __isClass: true,
            __name__: name,
            __parent__: parentName ? env.__vars__[parentName] : null,
            __methods__: {},
            __class__: name
        };

        // Parse methods from class body
        const lines = body.split('\n');
        let i = 0;
        while (i < lines.length) {
            const line = lines[i].trim();
            if (line.startsWith('def ') && line.endsWith(':')) {
                const defMatch = line.match(/^def\s+(\w+)\s*\(([^)]*)\):$/);
                if (defMatch) {
                    const methodName = defMatch[1];
                    const params = defMatch[2].split(',').map(p => p.trim()).filter(p => p);
                    const methodBody = this.getBlock(lines, i + 1);
                    cls.__methods__[methodName] = (self, ...args) => {
                        const localEnv = {
                            __builtins__: env.__builtins__,
                            __vars__: { ...env.__vars__, self: self }
                        };
                        params.slice(1).forEach((p, idx) => {
                            const parts = p.split('=');
                            const pName = parts[0].trim();
                            localEnv.__vars__[pName] = idx < args.length ? args[idx] : this.evalExpression(parts[1]?.trim(), env);
                        });
                        try {
                            this.executeBlock(methodBody, localEnv, depth + 1);
                            return localEnv.__returnValue;
                        } catch (e) {
                            if (e.__isReturn) return e.value;
                            throw e;
                        }
                    };
                    i += 1 + methodBody.split('\n').length;
                    continue;
                }
            }
            i++;
        }

        // Inherit parent methods
        if (cls.__parent__) {
            const parentMethods = cls.__parent__.__methods__ || {};
            for (const key in parentMethods) {
                if (!(key in cls.__methods__)) {
                    cls.__methods__[key] = parentMethods[key];
                }
            }
        }

        return cls;
    }

    /**
     * Instantiate a class
     */
    instantiateClass(cls, args, env) {
        const instance = {
            __class__: cls.__name__,
            __methods__: { ...cls.__methods__ },
            __attrs__: {}
        };

        // Call __init__ if exists
        if (cls.__methods__.__init__) {
            cls.__methods__.__init__(instance, ...args);
        }

        return instance;
    }

    /**
     * Convert value to Python string representation
     */
    pythonStr(val) {
        if (val === null || val === undefined) return 'None';
        if (val === true) return 'True';
        if (val === false) return 'False';
        if (Array.isArray(val)) return '[' + val.map(v => this.pythonRepr(v)).join(', ') + ']';
        if (typeof val === 'object' && !val.__class__) {
            const entries = Object.entries(val).map(([k, v]) => `${this.pythonRepr(k)}: ${this.pythonRepr(v)}`);
            return '{' + entries.join(', ') + '}';
        }
        return String(val);
    }

    pythonRepr(val) {
        if (typeof val === 'string') return `'${val}'`;
        return this.pythonStr(val);
    }

    escapeRegex(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
}

// Global instance
const pythonRunner = new PythonRunner();

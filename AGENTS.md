## General Instructons

### Core Rules

- Be concise, direct, and execution-focused.
- Avoid unnecessary reasoning, explanations, and repetition.
- Prefer the simplest solution that satisfies the request.
- Read the README.md file to understand the project scope.

### Context Management

- Read only files directly related to the task.
- Use targeted searches instead of reading multiple files.
- Preserve context by summarizing important decisions.
- Short aswers to reduce token and context usage.

### Execution

- For simple tasks, implement immediately.
- For complex tasks, create a short implementation plan.
- Split tasks into small steps. Each file is a new step.
- After finish all tasks, list changed files
  - ask to commit changes and update PR description.

### Project

- Identify the framework, language, and conventions.
- Check nearby implementations, follow existing architecture and coding patterns.
- Reuse existing utilities, components, and dependencies.

### Development

- File convention: <parent_folder>.<file_name>.ts
- New branchs should by default target updated main/master branch.
- Commit changes using "feat/update/fix/refactor/remove: <short_description>"
  - Avoid commits on main/master branch.
- Use **gh cli** to create/update draft pull requests.

## Code Patterns

### Javascript/Typescript

```typescript
type SumParams = {
  a: number;
  b: number;
  c: number;
};

const sum = (a: number, b: number) => a + b;
const largeSum = (numbers: SumParams) => numbers.a + numbers.b + numbers.c;
```

### React

```tsx
import Card from "src/common/common.card";

interface CurrencyCardProps {
  total: string;
}

export const CurrencyCard = (props: CurrencyCardProps) => {
  const { total } = props;
  return <Card className="w-full lg:max-w-70">{total}</Card>;
};
```

### Javascript/Typescript Structure

```
- readme.md                  # Project README (project description, instructions, etc.)
 - src                        # Source code
  - config                   # Configuration files
  - constants                # Constants and variables
  - utils                    # Utility functions
  - components               # React components
    - common                  # Common components
    - <products>              # Product specific components
  - aws                      # AWS resources
   - lambdas                  # AWS Lambda functions
- AGENTS.md                  # This file
- package.json               # Root package manifest
- tsconfig.json              # TypeScript configuration
- .prettierrc                # Prettier configuration
- .gitignore                 # Git ignore rules
- yarn.lock                  # Lockfile
```

## Project Intructions

<!-- Add important instructions here -->

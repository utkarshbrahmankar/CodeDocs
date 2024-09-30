##  Documentation for React Component: Temp

This documentation describes the functionality and implementation of the `Temp` React component. This component provides a user interface for showcasing sample code and allows users to copy it to their clipboard.

**Purpose:**

The `Temp` component is designed to:

- Display a code snippet within a visually appealing container.
- Highlight the code snippet using syntax highlighting.
- Allow users to copy the code to their clipboard with a simple click.
- Provide visual feedback on successful copy actions.

**Key Features:**

- **Code Snippet Display:** The component displays a code snippet (currently C++) with syntax highlighting.
- **Mouse Interaction:** The code snippet container reacts to mouse hover events, applying a shadow effect based on mouse position.
- **Copy to Clipboard:** A button is provided to copy the code snippet to the user's clipboard.
- **Copy Success Feedback:** A visual cue (text change) indicates successful copying.

**Implementation:**

The `Temp` component uses the following React hooks:

- `useState`: To manage component state variables, including:
    - `mousePosition`: Tracks mouse position within the window.
    - `isHovered`: Indicates whether the mouse is hovering over the code container.
    - `copySuccess`: Tracks whether the code has been successfully copied.
- `useEffect`: To attach and detach event listeners for mouse movements.

**Function Definitions:**

- **`handleMouseMove(event)`:**
    - Updates the `mousePosition` state with the current mouse coordinates (`clientX`, `clientY`).
- **`handleMouseEnter()`:**
    - Sets the `isHovered` state to `true` when the mouse enters the code container.
- **`handleMouseLeave()`:**
    - Sets the `isHovered` state to `false` when the mouse leaves the code container.
- **`copyToClipboard()`:**
    - Asynchronously copies the `cppCode` to the user's clipboard using `navigator.clipboard.writeText`.
    - Updates the `copySuccess` state to `true` on successful copy.
    - Resets the `copySuccess` state to `false` after 8 seconds.

**Usage:**

The `Temp` component can be used as follows:

```javascript
import Temp from './Temp';

function MyComponent() {
  return (
    <div>
      <Temp />
    </div>
  );
}
```

**Example 1: Default Usage:**

The `Temp` component is ready to use out of the box:

```html
<Temp />
```

This will render a code container with a C++ code snippet, a copy button, and the shadow effect.

**Example 2: Changing the Code Snippet:**

You can customize the displayed code by modifying the `cppCode` variable:

```javascript
import Temp from './Temp';

function MyComponent() {
  const pythonCode = `def hello_world():
  print("Hello, World!")`;

  return (
    <div>
      <Temp cppCode={pythonCode} />
    </div>
  );
}
```

This example will display a Python code snippet instead of C++.

**Example 3: Adding Custom Styling:**

You can apply custom styling to the `Temp` component by using CSS classes:

```javascript
import Temp from './Temp';

function MyComponent() {
  return (
    <div>
      <Temp className="my-custom-class" />
    </div>
  );
}
```

Then, in your CSS file, you can define the `my-custom-class` to modify the component's appearance.

**Additional Notes:**

- The shadow effect is calculated based on mouse position relative to the window center.
- The `copyToClipboard` function relies on browser APIs to access the clipboard. 
- The component provides a simple and effective way to display and copy code snippets.

This documentation provides a comprehensive overview of the `Temp` React component. It covers its purpose, key features, implementation, usage, and examples. It is intended to assist developers in understanding and utilizing this component effectively.

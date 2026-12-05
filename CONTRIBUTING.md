## Tech stack

In this project, the following things are used:

- VanillaJS, for most of the logic
- EmbelJS (v0.1.2) for all UI creation (see `src/lib/embel-v0.1.2/get-started.md` or `src/lib/embel-v0.1.2/reference.md` for more information). We'll use the ESM variant (not the UMD variant), since it's easier to maintain large codebases that way.

If you need additional tools or libraries you are welcome to add them.

## Folder structure

```
/                       HTML files are relative to the root, but in the root, there are also documentation files like this one
/src/                   Contains all javascript files. The generic `config.js` file also lives here
/src/algorithms/        Any utility or other kind of functions that would not fit anywhere else
/src/components/        Reusable embel component functions. Some might use `export default function ...`, but others export multiple functions
/src/lib/               Used libraries are stored here, such as Embel
/src/pages/             The javascript page files that belong to a html page
/src/stores/            App wide data, or data that is stored in `localStorage` or `sessionStorage`
/src/styles/            `eCss` styles that are reused a lot, but don't require a component function
```

## File names

Store files in the right directory, and use explicit file names like:

```
<file>.page.js
<file>.component.js
<file>.style.js
<file>.store.js
```

Every html file should have a file with the same name under `src/pages`. For example:

```
index.html -> src/pages/index.js
sub/item.html -> src/pages/item.js
```

## Component variables and order

An ideal component function should follow the following order:

```js
// The component definition with props, and props that are passed down to the container (the `attr` argument)
function MyComponent(prop1, ...attr) {
    // Styling first, follow the bellow format
    const <name>_s = eCss({someField: "someValue"});

    // References here, follow the bellow format
    /** @type {SomeHtmlElementType} */
    let <name>_r = null;

    // Calculated data here
    const a = 1 + 2;

    // Event handlers here
    const alertUser = () => alert("Hello, World!");

    // Rendering here, preferably return the element
    // Also use longer `e.Div` notation, so don't destructure `e` somewhere
    return e.Div(...attr, () => {
        <name>_r = e.H1("This is referenced in code");
        e.Button({click: alertUser}, "Click me!");
    });
}

```

## Styling

To keep this project easy to maintain and give it a vanilla look styling primarely changes positioning, not color. There could be exceptions to this, but if (for example) you want to make something grey, preferably use an opacity css property.

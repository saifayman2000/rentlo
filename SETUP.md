# Vue 3 + Tailwind CSS + Sass Setup

This project was created with the latest versions of Vue 3, Tailwind CSS, and Sass support.

## What's Included

- ✅ **Vue 3** (v3.5.22) - Latest version with Composition API
- ✅ **Vite** (v7.1.11) - Fast build tool
- ✅ **Tailwind CSS** (v4.1.16) - Utility-first CSS framework
- ✅ **Sass** (v1.93.3) - CSS preprocessor
- ✅ **PostCSS** with Autoprefixer - CSS processing

## Project Structure

```
vue-tailwind-app/
├── src/
│   ├── assets/
│   │   └── styles.scss          # Main Sass file with Tailwind directives
│   ├── App.vue                  # Main component with button examples
│   └── main.js                  # Entry point
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── package.json
```

## Configuration Files

### tailwind.config.js
Configured to scan all Vue, JS, TS, JSX, and TSX files in the src directory.

### postcss.config.js
Configured with Tailwind CSS and Autoprefixer plugins.

### styles.scss
Contains:
- Tailwind base, components, and utilities
- Custom Sass variables
- Custom component classes using @apply directive
- Example: `.custom-button` class

## Features Demonstrated

The App.vue file showcases:
1. **Interactive Counter Button** - Click to increment
2. **Primary Buttons** - Various colored buttons
3. **Outline Buttons** - Transparent with borders
4. **Rounded & Pill Buttons** - Different border radius styles
5. **Gradient Buttons** - Multiple gradient combinations
6. **Custom Sass Button** - Button using the `.custom-button` class from styles.scss

## Available Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## How to Run

1. Navigate to the project directory:
   ```bash
   cd vue-tailwind-app
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and visit the local URL shown in the terminal (usually http://localhost:5173)

## Tailwind CSS + Sass Integration

The project uses Sass preprocessing with Tailwind CSS:
- Tailwind directives are imported in `styles.scss`
- You can use Sass features (variables, mixins, nesting) alongside Tailwind
- The `@apply` directive allows you to apply Tailwind classes in your Sass

Example from styles.scss:
```scss
.custom-button {
  @apply bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded;
  
  &:active {
    transform: scale(0.98);
  }
}
```

## Next Steps

- Customize the Tailwind theme in `tailwind.config.js`
- Add more Sass variables and mixins in `styles.scss`
- Create new components in the `src/components/` directory
- Add routing with Vue Router if needed
- Add state management with Pinia if needed

Enjoy building with Vue 3, Tailwind CSS, and Sass! 🚀


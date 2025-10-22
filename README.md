# Configurable Widget

A React-based widget that can be embedded and configured from external websites without requiring administrative controls in the widget itself. All configuration is done externally through URL parameters, script tag attributes, or postMessage API.

## Features

- **Fully Configurable**: Control width, height, colors, fonts, and content
- **Multiple Embedding Methods**: iframe, script tag, or postMessage API
- **No Admin Panel**: All configuration done from parent website
- **Responsive Design**: Adapts to different screen sizes
- **Real-time Updates**: Dynamic configuration changes via postMessage

## Quick Start

### Development
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview
```

## Embedding the Widget

### Method 1: iframe with URL Parameters
```html
<iframe 
  src="https://your-widget-domain.com/?width=400px&height=300px&title=My%20Widget"
  width="400" 
  height="300" 
  frameborder="0">
</iframe>
```

### Method 2: Dynamic Configuration
```javascript
// Send configuration to widget
widgetFrame.contentWindow.postMessage({
  type: 'WIDGET_CONFIG',
  config: {
    backgroundColor: '#007bff',
    fontColor: 'white',
    title: 'Updated Title'
  }
}, '*');
```

## Configuration Options

### Visual Styling
- `width`, `height` - Widget dimensions
- `fontColor`, `backgroundColor` - Color scheme
- `fontSize`, `titleSize`, `subheadingSize` - Typography
- `borderRadius`, `padding` - Layout styling

### Content Control
- `showTitle`, `showSubheading`, `showDescription` - Element visibility
- `title`, `subheading`, `description` - Text content

## Documentation

- See `WIDGET_USAGE.md` for detailed configuration guide
- Open `examples.html` in browser for live examples
- All configuration is done externally - no admin panel needed

## Use Cases

- Embeddable widgets for third-party websites
- Configurable status displays
- Branded content widgets
- Dynamic information panels
- Customizable call-to-action components

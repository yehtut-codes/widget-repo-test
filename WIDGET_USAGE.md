# Widget Configuration Guide

This widget can be embedded and configured from external websites in multiple ways. All configuration is done externally - no admin panel is built into the widget itself.

## Configuration Options

### Visual Styling
- `width` - Widget width (default: "300px")
- `height` - Widget height (default: "200px")
- `fontColor` - Text color (default: "#333333")
- `backgroundColor` - Background color (default: "#ffffff")
- `borderRadius` - Border radius (default: "8px")
- `padding` - Internal padding (default: "16px")
- `fontSize` - Base font size (default: "16px")
- `titleSize` - Title font size (default: "24px")
- `subheadingSize` - Subheading font size (default: "18px")

### Content Control
- `showTitle` - Show/hide title (default: true)
- `showSubheading` - Show/hide subheading (default: true)
- `showDescription` - Show/hide description (default: true)
- `title` - Title text (default: "Widget Title")
- `subheading` - Subheading text (default: "Widget Subheading")
- `description` - Description text (default: "This is a configurable widget.")

## Method 1: iframe with URL Parameters

```html
<iframe 
  src="https://your-widget-domain.com/?width=400px&height=300px&fontColor=%23ff0000&backgroundColor=%23f0f0f0&showSubheading=false&title=Custom%20Title"
  width="400" 
  height="300" 
  frameborder="0">
</iframe>
```

### URL Parameter Examples:
- `?width=500px&height=400px` - Set dimensions
- `?fontColor=%23ff0000` - Red text (URL encoded #ff0000)
- `?backgroundColor=%23000000` - Black background
- `?showSubheading=false` - Hide subheading
- `?title=My%20Custom%20Title` - Custom title

## Method 2: Script Tag with Data Attributes

```html
<div id="widget-container"></div>
<script 
  src="https://your-widget-domain.com/widget.js"
  data-widget-width="400px"
  data-widget-height="300px"
  data-widget-font-color="#ff0000"
  data-widget-background-color="#f0f0f0"
  data-widget-show-subheading="false"
  data-widget-title="Custom Title"
  data-widget-container="widget-container">
</script>
```

## Method 3: PostMessage API (Advanced)

For dynamic configuration changes:

```javascript
// Send configuration to widget iframe
const widgetFrame = document.getElementById('widget-iframe');
widgetFrame.contentWindow.postMessage({
  type: 'WIDGET_CONFIG',
  config: {
    width: '500px',
    height: '350px',
    fontColor: '#0066cc',
    backgroundColor: '#f8f9fa',
    title: 'Updated Title',
    showSubheading: false
  }
}, '*');

// Listen for widget ready event
window.addEventListener('message', function(event) {
  if (event.data && event.data.type === 'WIDGET_READY') {
    console.log('Widget is ready for configuration');
  }
});
```

## Method 4: Parent Window Configuration

Set configuration in parent window before loading widget:

```html
<script>
window.widgetConfig = {
  width: '450px',
  height: '320px',
  fontColor: '#2c3e50',
  backgroundColor: '#ecf0f1',
  title: 'Parent Window Title',
  showDescription: false
};
</script>
<iframe src="https://your-widget-domain.com/" width="450" height="320"></iframe>
```

## Color Values

Colors can be specified in various formats:
- Hex: `#ff0000`, `#f00`
- RGB: `rgb(255, 0, 0)`
- RGBA: `rgba(255, 0, 0, 0.8)`
- Named colors: `red`, `blue`, `green`

## Size Values

Sizes can be specified in:
- Pixels: `300px`
- Percentage: `100%`
- EM units: `2em`
- REM units: `1.5rem`

## Boolean Values

For show/hide options, use:
- `true` or `"true"` to show
- `false` or `"false"` to hide

## Examples

### Minimal Red Widget
```html
<iframe 
  src="https://your-widget.com/?width=250px&height=150px&fontColor=white&backgroundColor=red&showSubheading=false"
  width="250" 
  height="150">
</iframe>
```

### Large Blue Widget with Custom Content
```html
<iframe 
  src="https://your-widget.com/?width=600px&height=400px&fontColor=%23ffffff&backgroundColor=%23007bff&title=Welcome&subheading=To%20Our%20Service&description=This%20is%20a%20custom%20description"
  width="600" 
  height="400">
</iframe>
```

### Compact Widget (Title Only)
```html
<iframe 
  src="https://your-widget.com/?width=200px&height=80px&showSubheading=false&showDescription=false&title=Status&fontSize=14px&titleSize=18px"
  width="200" 
  height="80">
</iframe>
```
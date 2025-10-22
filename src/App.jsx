import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [config, setConfig] = useState({
    width: '300px',
    height: '200px',
    fontColor: '#333333',
    backgroundColor: '#ffffff',
    showTitle: true,
    showSubheading: true,
    showDescription: true,
    title: 'Widget Title',
    subheading: 'Widget Subheading',
    description: 'This is a configurable widget.',
    borderRadius: '8px',
    padding: '16px',
    fontSize: '16px',
    titleSize: '24px',
    subheadingSize: '18px'
  })

  useEffect(() => {
    // Function to parse configuration from URL parameters (for iframe)
    const getConfigFromURL = () => {
      const urlParams = new URLSearchParams(window.location.search)
      const config = {}
      
      // Parse all possible configuration parameters
      const params = [
        'width', 'height', 'fontColor', 'backgroundColor',
        'showTitle', 'showSubheading', 'showDescription',
        'title', 'subheading', 'description', 'borderRadius',
        'padding', 'fontSize', 'titleSize', 'subheadingSize'
      ]
      
      params.forEach(param => {
        const value = urlParams.get(param)
        if (value !== null) {
          // Convert boolean strings to actual booleans
          if (value === 'true' || value === 'false') {
            config[param] = value === 'true'
          } else {
            config[param] = value
          }
        }
      })
      
      return config
    }

    // Function to parse configuration from parent window (for script tag embedding)
    const getConfigFromParent = () => {
      try {
        // Check if widget is embedded and parent has configuration
        if (window.parent !== window && window.parent.widgetConfig) {
          return window.parent.widgetConfig
        }
        
        // Check for data attributes on script tag
        const scripts = document.getElementsByTagName('script')
        for (let script of scripts) {
          if (script.src && script.src.includes('widget')) {
            const config = {}
            const attributes = script.attributes
            
            for (let attr of attributes) {
              if (attr.name.startsWith('data-widget-')) {
                const key = attr.name.replace('data-widget-', '').replace(/-([a-z])/g, (g) => g[1].toUpperCase())
                const value = attr.value
                
                // Convert boolean strings to actual booleans
                if (value === 'true' || value === 'false') {
                  config[key] = value === 'true'
                } else {
                  config[key] = value
                }
              }
            }
            
            return config
          }
        }
      } catch (e) {
        console.log('Could not access parent window configuration')
      }
      
      return {}
    }

    // Check for postMessage configuration (for iframe communication)
    const handleMessage = (event) => {
      if (event.data && event.data.type === 'WIDGET_CONFIG') {
        setConfig(prevConfig => ({
          ...prevConfig,
          ...event.data.config
        }))
      }
    }

    // Get configuration from various sources
    const urlConfig = getConfigFromURL()
    const parentConfig = getConfigFromParent()
    
    // Merge configurations (URL params take priority)
    const mergedConfig = {
      ...config,
      ...parentConfig,
      ...urlConfig
    }
    
    setConfig(mergedConfig)

    // Listen for postMessage updates
    window.addEventListener('message', handleMessage)
    
    // Send ready message to parent
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'WIDGET_READY' }, '*')
    }

    return () => {
      window.removeEventListener('message', handleMessage)
    }
  }, [])

  const widgetStyle = {
    width: config.width,
    height: config.height,
    backgroundColor: config.backgroundColor,
    color: config.fontColor,
    borderRadius: config.borderRadius,
    padding: config.padding,
    fontSize: config.fontSize,
    fontFamily: 'Arial, sans-serif',
    border: '1px solid #e0e0e0',
    boxSizing: 'border-box',
    overflow: 'auto'
  }

  const titleStyle = {
    fontSize: config.titleSize,
    fontWeight: 'bold',
    margin: '0 0 8px 0',
    color: config.fontColor
  }

  const subheadingStyle = {
    fontSize: config.subheadingSize,
    fontWeight: '600',
    margin: '0 0 12px 0',
    color: config.fontColor,
    opacity: 0.8
  }

  const descriptionStyle = {
    fontSize: config.fontSize,
    lineHeight: '1.5',
    margin: '0',
    color: config.fontColor
  }

  return (
    <div className="widget" style={widgetStyle}>
      {config.showTitle && (
        <h1 style={titleStyle}>{config.title}</h1>
      )}
      {config.showSubheading && (
        <h2 style={subheadingStyle}>{config.subheading}</h2>
      )}
      {config.showDescription && (
        <p style={descriptionStyle}>{config.description}</p>
      )}
    </div>
  )
}

export default App

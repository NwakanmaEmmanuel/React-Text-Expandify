import { useState } from 'react'

function TextExpander( {
    collapsedNumWords = 10,
    expandButtonText = "Show More",
    collapseButtonText = "Show Less",
    buttonColor = "#1f09cd",
    expanded = false,
    className,
    children

}) {

    const [isExpanded, setIsExpanded] = useState(expanded)

    const displayText = isExpanded 
        ? children 
        : children.split(" ").slice(0, collapsedNumWords).join(" ") + "...";

    const buttonStyle = {
        backGround: "none",
        border: "none",
        font: "inherit",
        cursor: "pointer",
        marginLeft: "6px",
        color: buttonColor
    }

  return (
    <div className={className}>
        <span>{displayText}</span>
        <button onClick={() => setIsExpanded((exp) => !exp)} style={buttonStyle} >
            {isExpanded ? collapseButtonText : expandButtonText}
        </button>
        
    </div>
  )
}

export default TextExpander
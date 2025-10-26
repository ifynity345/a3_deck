// StAuth10244: I Ifeanyi Bethel Aigbogun, 000904444 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

const { useState } = React;

// Right now this App just renders a title and some buttons.
// We'll wire up the real logic step by step.
function App() {
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Deck of Cards</h1>

      {/* top controls */}
      <div className="controls-row">
        <button>Deal 5</button>
        <button>Deal 7</button>
        <button>Reset</button>
        <button>Toss</button>
        <button>Wildcard</button>
        <button>Regroup</button>
      </div>

      {/* deck area */}
      <div className="deck-area">
        <div className="deck-rectangle">
          {/* This will become the clickable deck.
              For now it's just a placeholder box. */}
          <span className="deck-label">Deck (click me)</span>
        </div>
      </div>

      {/* dealt cards area */}
      <div className="cards-area">
        {/* We'll show face-up cards here later */}
        <p className="placeholder-msg">No cards dealt yet.</p>
      </div>
    </div>
  );
}

// Render <App /> into #root
const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);

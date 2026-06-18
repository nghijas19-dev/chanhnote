import { NoteShapeUtil, Tldraw } from 'tldraw'
import 'tldraw/tldraw.css'

// 1. Configure the note shape util to unlock manual scaling
const customShapeUtils = [
  NoteShapeUtil.configure({ 
    resizeMode: 'scale' 
  })
]

export default function App() {
  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      {/* 
        The persistenceKey automatically saves, updates, and loads the 
        infinite canvas state safely into the browser's IndexedDB engine.
      */}
      <Tldraw
        persistenceKey="my-local-infinite-canvas" 
        // Pass in the array of custom shape classes
				shapeUtils={customShapeUtils} />
    </div>
  )
}

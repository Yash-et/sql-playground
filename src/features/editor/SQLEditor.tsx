import CodeMirror from '@uiw/react-codemirror'
import { sql, SQLite } from '@codemirror/lang-sql'
import { EditorView } from '@codemirror/view'

interface SQLEditorProps {
  value: string
  onChange: (value: string) => void
}

export default function SQLEditor({ value, onChange }: SQLEditorProps) {
  return (
    <div className="sql-editor">
      <CodeMirror
        value={value}
        height="190px"
        minHeight="190px"
        extensions={[
          sql({ dialect: SQLite }),
          EditorView.contentAttributes.of({
            'aria-label': 'SQL query editor',
          }),
        ]}
        onChange={onChange}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLine: true,
          highlightSelectionMatches: true,
          foldGutter: true,
          autocompletion: true,
          tabSize: 2,
        }}
      />
    </div>
  )
}

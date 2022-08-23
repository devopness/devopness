const ts = require('typescript')

function compile() {
  const args = process.argv.slice(2)
  const files = args.filter(
    (item) => item.endsWith('ts') || item.endsWith('tsx')
  )

  const options = {
    rootNames: files,
    options: {
      noImplicitAny: false,
      noEmit: true,
      target: ts.ScriptTarget.ES5,
      module: ts.ModuleKind.CommonJS,
      esModuleInterop: true,
      moduleResolution: ts.ModuleResolutionKind.NodeNext,
      baseUrl: './',
      maxNodeModuleJsDepth: 0,
      jsx: 'react',
      paths: {
        app: ['src/app/*'],
        assets: ['src/assets/*'],
      },
    },
  }
  const program = ts.createProgram(options)
  const emitResult = program.emit()

  const allDiagnostics = ts
    .getPreEmitDiagnostics(program)
    .concat(emitResult.diagnostics)

  const relatedErrors = allDiagnostics.filter((diagnostic) => {
    return files.some(
      (arg) => diagnostic.file && arg.endsWith(diagnostic.file.fileName)
    )
  })
  relatedErrors.forEach((diagnostic) => {
    if (diagnostic.file) {
      const { line, character } = ts.getLineAndCharacterOfPosition(
        diagnostic.file,
        diagnostic.start
      )
      const message = ts.flattenDiagnosticMessageText(
        diagnostic.messageText,
        '\n'
      )
      console.log(
        `${diagnostic.file.fileName} (${line + 1},${character + 1}): ${message}`
      )
    } else {
      console.log(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
    }
  })
  let exitCode = relatedErrors.length === 0 ? 0 : 1
  process.exit(exitCode)
}
compile()

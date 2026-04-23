const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors")
const compiler = require("compilex")

const app = express()
const options = { stats: true }
compiler.init(options)

app.use(cors())
app.use(bodyParser.json())

app.post("/compile", function (req, res) {
  const { code, input, lang } = req.body

  if (!code || !lang) {
    return res.status(400).json({ output: "Error: missing code or language." })
  }

  const hasInput = input && input.trim().length > 0
  const envData = { OS: "windows" }

  try {
    if (lang === "Python") {
      if (hasInput) {
        compiler.compilePythonWithInput(envData, code, input, function (data) {
          if (data.error) return res.json({ output: data.error })
          res.json({ output: data.output || "" })
        })
      } else {
        compiler.compilePython(envData, code, function (data) {
          if (data.error) return res.json({ output: data.error })
          res.json({ output: data.output || "" })
        })
      }
    } else if (lang === "Java") {
      if (hasInput) {
        compiler.compileJavaWithInput(envData, code, input, function (data) {
          if (data.error) return res.json({ output: data.error })
          res.json({ output: data.output || "" })
        })
      } else {
        compiler.compileJava(envData, code, function (data) {
          if (data.error) return res.json({ output: data.error })
          res.json({ output: data.output || "" })
        })
      }
    } else if (lang === "Cpp") {
      if (hasInput) {
        compiler.compileCPPWithInput(envData, code, input, function (data) {
          if (data.error) return res.json({ output: data.error })
          res.json({ output: data.output || "" })
        })
      } else {
        compiler.compileCPP(envData, code, function (data) {
          if (data.error) return res.json({ output: data.error })
          res.json({ output: data.output || "" })
        })
      }
    } else {
      res.status(400).json({ output: "Unsupported language." })
    }
  } catch (err) {
    res.status(500).json({ output: "Server error: " + err.message })
  }
})

app.get("/health", (req, res) => res.json({ status: "ok" }))

app.listen(4000, () => console.log("Backend running on http://localhost:4000"))

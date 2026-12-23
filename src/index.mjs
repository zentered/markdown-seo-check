import * as core from '@actions/core'
import * as github from '@actions/github'
import checkMarkdownFile from './seocheck.mjs'
import listFiles from './listFiles.mjs'
import comment from './comment.mjs'

async function run() {
  const octokit = github.getOctokit(process.env.GITHUB_TOKEN)
  const context = github.context

  try {
    core.info(`Starting Markdown SEO Check ...`)
    const files = await listFiles()
    if (!files || files.length === 0) {
      return
    }
    const results = files.map(checkMarkdownFile).filter((i) => i.file)
    const hasErrors = results.filter((r) => r.errors && r.errors.length > 0)
    const unreadable = results.filter((r) => r.parseError)
    for (const r of unreadable) {
      core.error(`${r.file}: ${r.parseError}`)
    }
    const message = comment(results)
    if (message && message.length > 0) {
      await octokit.rest.issues.createComment({
        ...context.repo,
        issue_number: context.payload.number,
        body: `SEO Check: \n\n${message}`
      })
    }

    if (hasErrors.length > 0) {
      for (const r of hasErrors) {
        const details = r.errors
          .map((e) => `${e.attribute}: ${e.actual} (expected ${e.expected})`)
          .join(', ')
        core.warning(`${r.file}: ${details}`)
      }
    }
    if (hasErrors.length > 0 || unreadable.length > 0) {
      core.setFailed('Check failed.')
    }
  } catch (error) {
    core.error(error)
    core.setFailed(error.message)
  }
}

run()

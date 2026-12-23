# Markdown SEO Check

> **Deprecated.** This action is deprecated and no longer maintained. The
> repository is archived. No fixes or releases will follow. v1.1.6 and earlier
> evaluate JavaScript frontmatter (`---js`) in the Markdown files they check.
> This runs code from those files. v1.1.7 rejects JavaScript frontmatter. Do not
> run the action on content you do not trust. Remove the action from your
> workflows.

<p align="center">
  <img src="res/markdowncheck.png">
</p>

<p align="center">
  <a href="https://github.com/zentered/markdown-seo-check/actions/workflows/seocheck.yml"><img alt="Workflow Integration Test status" src="https://github.com/zentered/markdown-seo-check/actions/workflows/seocheck.yml/badge.svg"></a>
  <a href="https://github.com/zentered/markdown-seo-check/actions/workflows/test.yml"><img alt="Unit Test status" src="https://github.com/zentered/markdown-seo-check/actions/workflows/test.yml/badge.svg"></a>
  <a href="https://github.com/zentered/markdown-seo-check/actions/workflows/publish.yml"><img alt="Unit Test status" src="https://github.com/zentered/markdown-seo-check/actions/workflows/publish.yml/badge.svg"></a>
  <a href="https://semantic-release.gitbook.io/semantic-release/"><img alt="Semantic Release bagde" src="https://img.shields.io/badge/%20%20%F0%9F%93%A6%F0%9F%9A%80-semantic--release-e10079.svg"></a>
  <a href="https://zentered.co"><img alt="Semantic Release bagde" src="https://img.shields.io/badge/>-Zentered-lightgrey?style=flat"></a>
</p>

Validate markdown files with SEO best practices. Creates a pull request comment
and fails if conditions are not met.

## Table of Contents

- [Usage](#usage)
- [Inputs](#inputs)
- [Outputs](#outputs)

## Usage

The Action reads the changed files of a pull request through the GitHub API. It
does not need `actions/checkout`. Do not check out the pull request head under
`pull_request_target`: that runs untrusted code with a write token. Read more
about the `pull_request_target` trigger
[here](https://securitylab.github.com/research/github-actions-preventing-pwn-requests).

If your repo is public and you have pull requests from forks,
`pull_request_target` is required, as this Action creates a comment on a Pull
Request and therefore requires write permission. If your repo is private, you
can use `pull_request` instead.

```yaml
name: check

on: pull_request_target

permissions:
  contents: read
  pull-requests: write

jobs:
  seocheck:
    name: Markdown SEO Check
    runs-on: ubuntu-latest
    steps:
      - name: Markdown SEO Check
        uses: zentered/markdown-seo-check@vX.Y.Z # a version later than v1.1.6
        with:
          max_title_length: 70
          max_description_length: 150
          max_slug_length: 100
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## Inputs

| Name                     | Requirement | Default        | Description                                                                                                                             |
| ------------------------ | ----------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `includes`               | optional    | `{*.md,*.mdx}` | Glob to include specific files or folders. See [glob-to-regexp usage](https://www.npmjs.com/package/glob-to-regexp#usage) for examples. |
| `excludes`               | optional    | ''             | Glob to exclude files or folders                                                                                                        |
| `max_title_length`       | required    | 70             | Maximum length of page title                                                                                                            |
| `max_description_length` | required    | 150            | Maximum length of description                                                                                                           |
| `max_slug_length`        | required    | 100            | Maximum length of slug                                                                                                                  |

## Outputs

![screenshot of github comment](res/output.png)

## Contributing

See [CONTRIBUTING](CONTRIBUTING.md).

## License

See [LICENSE](LICENSE).

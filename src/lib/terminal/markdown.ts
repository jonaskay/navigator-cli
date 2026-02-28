import type {InlineCode, Link, List, Paragraph, Root, Text} from 'mdast'
import type {Node, Parent} from 'unist'

import chalk from 'chalk'
import remarkParse from 'remark-parse'
import {unified} from 'unified'

function renderNode(node: Node): string {
  switch (node.type) {
    case 'list': {
      const l = node as List
      return (
        l.children
          .map((item, i) => {
            const bullet = l.ordered ? chalk.cyan(`${i + 1}.`) : chalk.cyan('•')
            const content = (item as Parent).children
              .map((n) => renderNode(n))
              .join('')
              .trim()
            return `${bullet} ${content}`
          })
          .join('\n') + '\n'
      )
    }

    case 'paragraph': {
      const text = (node as Paragraph).children.map((n) => renderInline(n)).join('')
      return '\n' + wrapText(text) + '\n'
    }

    case 'root': {
      return (node as Root).children.map((n) => renderNode(n)).join('\n')
    }

    default: {
      return ''
    }
  }
}

function renderInline(node: Node): string {
  switch (node.type) {
    case 'inlineCode': {
      return chalk.blue((node as InlineCode).value)
    }

    case 'link': {
      return chalk.blue.underline(extractText(node as Link))
    }

    case 'text': {
      return (node as Text).value
    }

    default: {
      return ''
    }
  }
}

function extractText(node: Parent): string {
  return node.children
    .map((n: Node) => {
      if (hasStringValue(n)) return n.value
      if (hasChildren(n)) return extractText(n)

      return ''
    })
    .join('')
}

function hasStringValue(node: Node): node is Node & {value: string} {
  return 'value' in node && typeof (node as {value?: unknown}).value === 'string'
}

function hasChildren(node: Node): node is Parent {
  return 'children' in node && Array.isArray((node as {children?: unknown}).children)
}

function wrapText(text: string): string {
  const width = process.stdout.columns
  const words = text.split(' ')
  const lines: string[] = []

  let current = ''
  for (const word of words) {
    if ((current + word).length > width) {
      lines.push(current.trimEnd())
      current = ''
    }

    current += word + ' '
  }

  if (current.trim()) lines.push(current.trimEnd())

  return lines.join('\n')
}

export default function parseMarkdown(raw: string): string {
  const tree = unified().use(remarkParse).parse(raw)

  return renderNode(tree)
}

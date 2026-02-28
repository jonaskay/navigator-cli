import fs from 'node:fs'

export default class IssueStore {
  directory: string

  constructor(directory: string) {
    this.directory = directory
  }

  isEmpty(): boolean {
    const issues = fs.readdirSync(this.directory)
    return issues.length === 0
  }
}

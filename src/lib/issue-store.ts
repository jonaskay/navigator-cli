import fs from 'fs'

export default class IssueStore {
  issuesDirectory: string

  constructor(issuesDirectory: string) {
    this.issuesDirectory = issuesDirectory
  }

  isEmpty(): boolean {
    const issues = fs.readdirSync(this.issuesDirectory)
    return issues.length === 0
  }
}

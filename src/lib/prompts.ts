export function generateDonePrompt() {
  return `Issue is resolved. Changes are not committed. Commit the changes with a message that describes what changed and why. Mark the issue as resoled.`
}

export function generateNextPrompt(issuesDirectory: string) {
  return `Find the next issue to work on. Check the ${issuesDirectory} directory. Make a step-by-step plan for the issue.`
}

export function generateStartupPrompt(issuesDirectory: string) {
  return `Find current issues. Check GitHub issues and ${issuesDirectory} directory. If there are no issues, analyze the current repository and generate a list of improvements. Draft GitHub issues for them and save the drafts in markdown files in the ${issuesDirectory} directory.`
}

export function generateStartupPrompt(issuesDirectory: string) {
  return `Find current issues. Check GitHub issues and ${issuesDirectory} directory. If there are no issues, analyze the current repository and generate a list of improvements. Draft GitHub issues for them and save the drafts in markdown files in the ${issuesDirectory} directory.`
}

export function generateNextPrompt(issuesDirectory: string) {
  return `Find the next issue to work on. Check the ${issuesDirectory} directory. Make a step-by-step plan for the issue.`
}

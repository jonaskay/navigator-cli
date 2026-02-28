export function generateStartupPrompt(issuesDirectory: string) {
  return `Find current issues. Check GitHub issues and ${issuesDirectory} directory. If there are no issues, analyze the current repository and generate a list of improvements. Draft GitHub issues for them and save the drafts in markdown files in the ${issuesDirectory} directory.`
}

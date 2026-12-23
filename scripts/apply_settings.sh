#!/bin/bash

# Applies the merge settings, Actions permissions and rulesets of this repository to a GitHub repository.
#
#   ./scripts/apply_settings.sh <owner/repo> [required check]...

set -euo pipefail

REPO="${1:?usage: apply_settings.sh <owner/repo> [required check]...}"
shift
RULESETS="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.github/rulesets" && pwd)"

gh api --silent -X PATCH "repos/$REPO" \
  -f default_branch=develop \
  -F allow_squash_merge=true \
  -F allow_merge_commit=false \
  -F allow_rebase_merge=false \
  -f squash_merge_commit_title=PR_TITLE \
  -f squash_merge_commit_message=PR_BODY \
  -F delete_branch_on_merge=true

# The version pull request is opened by GitHub Actions.
gh api --silent -X PUT "repos/$REPO/actions/permissions/workflow" \
  -f default_workflow_permissions=read \
  -F can_approve_pull_request_reviews=true

for name in develop main; do
  body="$(jq '
    if .name == "develop" and ($ARGS.positional | length) > 0 then
      .rules += [{
        type: "required_status_checks",
        parameters: {
          strict_required_status_checks_policy: false,
          required_status_checks: [$ARGS.positional[] | { context: . }]
        }
      }]
    else . end
  ' "$RULESETS/$name.json" --args "$@")"
  id="$(gh api "repos/$REPO/rulesets" --jq ".[] | select(.name == \"$name\") | .id")"
  if [ -n "$id" ]; then
    gh api --silent -X PUT "repos/$REPO/rulesets/$id" --input - <<<"$body"
  else
    gh api --silent -X POST "repos/$REPO/rulesets" --input - <<<"$body"
  fi
done

echo "Applied settings to $REPO"

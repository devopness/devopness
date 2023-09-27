// usage `PR_DESCRIPTION_JSON=$(cat ./pr-validate-description-test-data.json | base64) node pr-validate-description.js`

let inputData = Buffer.from(process.env.PR_DESCRIPTION_JSON, 'base64').toString(
  'utf8'
)
let prDescription = JSON.parse(inputData)

validateQaSection(prDescription.Quality_Assurance)
validateResolvedIssuesSection(prDescription.Issues_resolved_by_this_PR)

function fail(fieldName, message) {
  console.log(`❌ ${fieldName}:\n  > ${message}`)
  process.exitCode = 1
}

function pass(fieldName, message) {
  console.log(`✅ ${fieldName}:\n  > ${message}`)
}

function validateQaSection(qaSection) {
  const REASON_NOT_TESTED_TITLE = '- Reason this PR cannot be tested remotely:'
  const SUCCESS_CRITERIA_TITLE =
    '- Once this change is deployed, success criteria is:'
  const URL_TITLE = '- URL of web app instance used for testing this change:'
  let qaCheckList = qaSection.bodies.filter((item) => item.type === 'list')[0]
  let qaTestedYes = qaCheckList.items[1].tokens[1].items[0]
  let qaTestedNo = qaCheckList.items[1].tokens[1].items[1]

  let successCriteria = qaCheckList.items[0]
  if (successCriteria.raw.trim() == SUCCESS_CRITERIA_TITLE) {
    fail(
      'Success criteria',
      `Pull requests must have a short description of success criteria, in field "${successCriteria.raw}"`
    )
  } else {
    pass('Success criteria', successCriteria.raw)
  }

  if (!qaTestedYes.checked && !qaTestedNo.checked) {
    fail(
      'Tested in remote instance',
      `Pull request description must answer YES or NO to question "${qaCheckList.items[1].raw}"`
    )
  }

  if (qaTestedYes.checked) {
    let url = qaTestedYes.tokens.filter(
      (item) => item.type == 'list' && item.raw.includes(URL_TITLE)
    )[0]
    if (url.raw.trim() == URL_TITLE) {
      fail(
        'URL of remote instance used for testing',
        `Pull requests that were tested must specify the URL of web app instance used for testing, in field "${url.raw}"`
      )
    } else {
      pass('URL of remote instance used for testing', url.raw)
    }
  } else {
    if (qaTestedNo.checked) {
      let reason = qaTestedNo.tokens.filter(
        (item) =>
          item.type == 'list' && item.raw.includes(REASON_NOT_TESTED_TITLE)
      )[0]
      if (reason.raw.trim() == REASON_NOT_TESTED_TITLE) {
        fail(
          'Reason for not testing remotely',
          `Pull requests that cannot be tested remotely must answer the reason why it couldn't be tested, in field "${reason.raw}"`
        )
      } else {
        pass('Reason for not testing remotely', reason.raw)
      }
    }
  }
}

function validateResolvedIssuesSection(resolvedIssues) {
  const JIRA_ISSUE_FORMAT = /DVN-[0-9]+/g
  const issuesCheckList = resolvedIssues.bodies.filter((item) => item.type === 'list').at(0)
  const issueList = issuesCheckList?.raw.match(JIRA_ISSUE_FORMAT) ?? []

  if (issueList.length === 0) {
    fail(
      'Missing resolved issues list',
      `Pull requests must specify at least one resolved issue, in field "${issuesCheckList.raw}"`
    )
  } else {
    pass('Issues resolved by this pull request', issueList)
  }
}

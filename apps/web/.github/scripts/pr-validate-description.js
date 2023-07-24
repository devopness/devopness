// usage `PR_DESCRIPTION_JSON=$(cat ./pr-validate-description-test-data.json | base64) node pr-validate-description.js`

let inputData = Buffer.from(process.env.PR_DESCRIPTION_JSON, 'base64').toString(
  'utf8'
)
let prDescription = JSON.parse(inputData)

validateQaSection(prDescription.Quality_Assurance)

function fail(message) {
  console.log(`❌ ${message}`)
  process.exitCode = 1
}

function pass(message) {
  console.log(`✅ ${message}`)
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
      `Success criteria:\n  Pull requests must have a short description of success criteria, in field "${successCriteria.raw}"`
    )
  } else {
    pass(successCriteria.raw)
  }

  if (qaTestedYes.checked) {
    let url = qaTestedYes.tokens.filter(
      (item) => item.type == 'list' && item.raw.includes(URL_TITLE)
    )[0]
    if (url.raw.trim() == URL_TITLE) {
      fail(
        `URL of remote instance used for testing:\n  Pull requests that were tested must specify the URL of web app instance used for testing, in field "${url.raw}"`
      )
    } else {
      pass(url.raw)
    }
  } else {
    if (qaTestedNo.checked) {
      let reason = qaTestedNo.tokens.filter(
        (item) =>
          item.type == 'list' && item.raw.includes(REASON_NOT_TESTED_TITLE)
      )[0]
      if (reason.raw.trim() == REASON_NOT_TESTED_TITLE) {
        fail(
          `Pull requests that cannot be tested remotely must answer the reason why it couldn't be tested, in field "${reason.raw}"`
        )
      } else {
        pass(reason.raw)
      }
    } else {
      fail(
        `Pull request description must answer YES or NO to question "${qaCheckList.items[1].raw}"`
      )
    }
  }
}

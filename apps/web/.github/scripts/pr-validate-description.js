const fs = require('fs')
const path = require('path')

let hasFailures = false

function fail(fieldName, message) {
  console.log(`❌ ${fieldName}:
  > ${message}`)
  hasFailures = true
}

function pass(fieldName, message) {
  console.log(`✅ ${fieldName}:
  > ${message}`)
}

function readPrDescriptionJson() {
  const inputFilePath = path.join(__dirname, 'tmp-pr-description-data.json')
  try {
    const inputData = fs.readFileSync(inputFilePath, 'utf8')
    return JSON.parse(inputData)
  } catch (error) {
    fail('Input', `Failed to read or parse ${inputFilePath}: ${error.message}`)
    return null
  }
}

function getFirstListBody(section) {
  if (!section || !Array.isArray(section.bodies)) return null
  return section.bodies.find((body) => body.type === 'list') || null
}

function findNestedListInItem(item) {
  if (!item || !Array.isArray(item.tokens)) return null
  return item.tokens.find((token) => token.type === 'list') || null
}

function getTextAfterPrefix(rawText, prefix) {
  const text = (rawText || '').trim()
  if (!text.startsWith(prefix)) return null
  return text.slice(prefix.length).trim()
}

function validateQaSection(qaSection) {
  const SECTION_NAME = 'Quality Assurance'
  const REASON_NOT_TESTED_TITLE = '- Reason this PR cannot be tested remotely:'
  const SUCCESS_CRITERIA_TITLE =
    '- Once this change is deployed, success criteria is:'
  const URL_TITLE = '- URL of web app instance used for testing this change:'
  const TESTED_QUESTION_TITLE =
    '- Is this change tested in a remote non-production environment?'

  const qaList = getFirstListBody(qaSection)
  if (!qaList) {
    fail(
      SECTION_NAME,
      'Could not find the checklist items. Please keep the original checklist structure.'
    )
    return
  }

  // Success criteria must not be left as the placeholder only
  const successItem = (qaList.items || []).find((it) =>
    (it.raw || '').trim().startsWith(SUCCESS_CRITERIA_TITLE)
  )
  if (!successItem) {
    fail(
      'Success criteria',
      'Missing the "Once this change is deployed, success criteria is:" item.'
    )
  } else {
    const successText = getTextAfterPrefix(
      successItem.raw,
      SUCCESS_CRITERIA_TITLE
    )
    if (!successText || successText.length < 3) {
      fail('Success criteria', 'Provide a short description after the title.')
    } else {
      pass('Success criteria', 'Provided')
    }
  }

  // Tested YES/NO must have exactly one checked
  const testedParent = (qaList.items || []).find((it) =>
    (it.raw || '').trim().startsWith(TESTED_QUESTION_TITLE)
  )
  if (!testedParent) {
    fail(
      SECTION_NAME,
      'Missing the question about testing in a remote environment.'
    )
    return
  }

  const yesNoList = findNestedListInItem(testedParent)
  if (
    !yesNoList ||
    !Array.isArray(yesNoList.items) ||
    yesNoList.items.length < 2
  ) {
    fail(
      SECTION_NAME,
      'Could not find YES/NO options under the testing question.'
    )
    return
  }

  const yesItem = yesNoList.items[0]
  const noItem = yesNoList.items[1]
  const yesChecked = !!yesItem?.checked
  const noChecked = !!noItem?.checked

  if (yesChecked === noChecked) {
    fail('QA tested', 'Check exactly one of YES or NO.')
  } else {
    pass('QA tested', yesChecked ? 'YES selected' : 'NO selected')
  }

  if (yesChecked) {
    const yesChildList = findNestedListInItem(yesItem)
    const urlItem = yesChildList?.items?.find((it) =>
      (it.raw || '').trim().startsWith(URL_TITLE)
    )

    if (!urlItem) {
      fail('QA URL', 'Provide the URL item under YES.')
    } else {
      const urlText = getTextAfterPrefix(urlItem.raw, URL_TITLE)
      if (!urlText || urlText.length < 3) {
        fail('QA URL', 'Provide a non-empty URL after the title.')
      } else {
        pass('QA URL', 'Provided')
      }
    }
  }

  if (noChecked) {
    const noChildList = findNestedListInItem(noItem)
    const reasonItem = noChildList?.items?.find((it) =>
      (it.raw || '').trim().startsWith(REASON_NOT_TESTED_TITLE)
    )

    if (!reasonItem) {
      fail('QA reason', 'Provide the reason item under NO.')
    } else {
      const reasonText = getTextAfterPrefix(
        reasonItem.raw,
        REASON_NOT_TESTED_TITLE
      )
      if (!reasonText || reasonText.length < 3) {
        fail('QA reason', 'Provide a non-empty reason after the title.')
      } else {
        pass('QA reason', 'Provided')
      }
    }
  }
}

function validateResolvedIssuesSection(resolvedIssuesSection) {
  const SECTION_NAME = 'Issues resolved by this PR'
  const list = getFirstListBody(resolvedIssuesSection)

  if (!list || !Array.isArray(list.items) || list.items.length === 0) {
    fail(SECTION_NAME, 'Provide at least one issue in the checklist.')
    return
  }

  const checkedItems = list.items.filter((it) => !!it.checked)
  if (checkedItems.length === 0) {
    fail(SECTION_NAME, 'Check at least one issue that this PR resolves.')
    return
  }

  const checkedDvn = checkedItems.filter((it) => /DVN-\d+/i.test(it.raw || ''))
  if (checkedDvn.length === 0) {
    fail(SECTION_NAME, 'Checked items must reference a DVN-<number> ticket.')
  } else {
    pass(SECTION_NAME, `Found ${checkedDvn.length} checked DVN issue(s).`)
  }
}

function main() {
  const prDescription = readPrDescriptionJson()
  if (!prDescription) {
    process.exitCode = 1
    return
  }

  validateQaSection(prDescription.Quality_Assurance)
  validateResolvedIssuesSection(prDescription.Issues_resolved_by_this_PR)

  if (!hasFailures) {
    console.log('🎉 All PR description checks passed.')
  }

  // Set the overall exit code based on failures
  if (hasFailures) {
    process.exitCode = 1
  }
}

main()

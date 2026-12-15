// DO NOT MODIFY - prints the Tech Check 05 score after the tests run.
export default class ScoreReporter {
  onTestRunEnd(testModules) {
    const tests = testModules.flatMap((module) => [...module.children.allTests()])
    const passed = tests.filter((test) => test.result().state === 'passed')
    const failed = tests.filter((test) => test.result().state === 'failed')
    const line = '='.repeat(60)

    console.log(`\n${line}`)
    console.log(`  TECH CHECK 05 SCORE: ${passed.length}/${tests.length} tests passing`)
    if (failed.length > 0) {
      console.log('\n  Failed:')
      failed.forEach((test) => console.log(`   x ${test.name}`))
    }
    console.log(`${line}\n`)
  }
}

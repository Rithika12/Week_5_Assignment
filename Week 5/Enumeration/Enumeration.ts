enum Environment{
    'LOCAL', 
    'DEVELOPMENT', 
    'STAGING', 
    'PRODUCTION'
}
function runTests(env: Environment):void {
    console.log(`Executing in ${Environment[env]} environment`)
}
runTests(Environment.LOCAL);
runTests(Environment.DEVELOPMENT);
runTests(Environment.STAGING);
runTests(Environment.PRODUCTION);
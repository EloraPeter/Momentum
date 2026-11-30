const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadAppWithoutStartingDom() {
    const source = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8')
        .split('// Start the app')[0];
    const localStorage = {
        getItem: () => null,
        setItem: () => {},
        removeItem: () => {}
    };
    const context = {
        window: { jspdf: { jsPDF: function jsPDF() {} }, MOMENTUM_FIREBASE_CONFIG: {} },
        document: { readyState: 'loading', addEventListener: () => {} },
        localStorage,
        console,
        Date,
        setTimeout,
        clearTimeout
    };
    vm.createContext(context);
    vm.runInContext(source, context);
    return context;
}

{
    const context = loadAppWithoutStartingDom();
    const result = vm.runInContext(`mergeSnapshots(
      { skills: '[{"id":"same","name":"cloud"},{"id":"cloud-only"}]', styledLogs: '[{"id":"cloud-log"}]', unlockedBadges: '["one"]' },
      { skills: '[{"id":"same","name":"device"},{"id":"device-only"}]', styledLogs: '[{"id":"device-log"}]', unlockedBadges: '["one","two"]' }
    )`, context);

    assert.deepEqual(JSON.parse(result.skills), [
        { id: 'same', name: 'cloud' }, { id: 'cloud-only' }, { id: 'device-only' }
    ]);
    assert.deepEqual(JSON.parse(result.styledLogs), [{ id: 'cloud-log' }, { id: 'device-log' }]);
    assert.deepEqual(JSON.parse(result.unlockedBadges), ['one', 'two']);
}

{
    const context = loadAppWithoutStartingDom();
    const result = vm.runInContext(`mergeSnapshots(
      { userXP: '30', userLevel: '3', streak: '4', lastActivityDate: '2026-04-02' },
      { userXP: '45', userLevel: '2', streak: '8', lastActivityDate: '2026-04-03' }
    )`, context);

    assert.equal(result.userXP, '45');
    assert.equal(result.userLevel, '3');
    assert.equal(result.streak, '8');
    assert.equal(result.lastActivityDate, '2026-04-03');
}

{
    const context = loadAppWithoutStartingDom();
    assert.equal(vm.runInContext('getMomentumClient()', context), null);
}

console.log('Momentum sync checks passed.');

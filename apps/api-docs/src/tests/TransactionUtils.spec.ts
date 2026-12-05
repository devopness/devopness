// why: DevopnessAPI imports sync-request, whose sync-rpc client spawns a detached
// child process at module-load time. In Jest's default worker mode the child keeps
// the worker's stdio pipe open after the run, so Jest never exits (the CI hang on
// PR #3921). The tests here never call the API, so replace the module with an
// empty class factory — a factory-less automock would still evaluate the real
// module and spawn the child.
jest.mock('../DevopnessAPI', () => ({
    __esModule: true,
    default: class DevopnessAPI {},
}));

// why: envLoader calls process.exit(1) at import time when API credentials are
// missing, which would kill the test process on CI runs without repository
// secrets. Mock it before importing TransactionUtils so the real check never runs.
jest.mock('../envLoader', () => ({
    __esModule: true,
    default: {
        CREDENTIAL_AWS_ACCESS_KEY_ID: '',
        CREDENTIAL_AWS_SECRET_ACCESS_KEY: '',
        CREDENTIAL_GITHUB_ACCESS_TOKEN: '',
        DEVOPNESS_USER_ID: '',
        DEVOPNESS_USER_URL_SLUG: '',
        DEVOPNESS_PERSONAL_ACCESS_TOKEN: '',
    },
}));

import FixtureStore from '../FixtureStore';
import Logger from '../Logger';
import TransactionUtils from '../TransactionUtils';
import { Transaction } from 'hooks';

const makeTransaction = (uri: string): Transaction =>
    ({
        id: `POST (201) ${uri}`,
        name: 'addVariable201',
        slug: 'addVariable201',
        origin: {
            filename: 'api-docs-output.apib',
            apiName: 'Devopness API',
            resourceGroupName: 'Servers',
            resourceName: 'Servers',
            actionName: 'Add variable',
            exampleName: 'addVariable201',
        },
        host: 'api.devopness.dev',
        port: 443,
        protocol: 'https:',
        fullPath: uri,
        request: {
            method: 'POST',
            uri,
        },
        expected: {
            statusCode: 201,
            headers: {},
            body: '',
            bodySchema: {},
        },
        real: {
            statusCode: '',
            headers: {},
            body: '',
            bodyEncoding: 'utf8',
        },
        skip: false,
        fail: false,
        test: {
            start: new Date(),
            end: new Date(),
            duration: 0,
            startedAt: 0,
            title: 'addVariable201',
            request: {
                method: 'POST',
                uri,
            },
            actual: null,
            expected: null,
            status: 0,
            message: '',
            results: null,
            valid: false,
            origin: {
                filename: 'api-docs-output.apib',
                apiName: 'Devopness API',
                resourceGroupName: 'Servers',
                resourceName: 'Servers',
                actionName: 'Add variable',
                exampleName: 'addVariable201',
            },
        },
        bodyInputDependencies: [],
        pathInputs: [],
        pathInputDependencies: {},
        output: null,
        requiresAuth: false,
        method: 'post',
    } as unknown as Transaction);

test('rewriteTransactionRequestUriResourceId() marks the transaction as failed and keeps the request URI unchanged when the fixture is missing', () => {
    const fixtureStore = new FixtureStore();
    const transactionUtils = new TransactionUtils(fixtureStore, new Logger(() => {}));
    const hook = transactionUtils.rewriteTransactionRequestUriResourceId(['server']);
    const transaction = makeTransaction('/variables/server/4');

    hook(transaction);

    expect(transaction.fail).toBe(true);
    expect(transaction.fullPath).toBe('/variables/server/4');
    expect(transaction.id).toBe('POST (201) /variables/server/4');
});

test('rewriteTransactionRequestUriResourceId() still rewrites the request URI when the transaction has already failed for an unrelated reason', () => {
    const fixtureStore = new FixtureStore();
    fixtureStore.put('server', { id: '42' });
    const transactionUtils = new TransactionUtils(fixtureStore, new Logger(() => {}));
    const hook = transactionUtils.rewriteTransactionRequestUriResourceId(['server']);
    const transaction = makeTransaction('/variables/server/4');
    transaction.fail = true;

    hook(transaction);

    expect(transaction.fail).toBe(true);
    expect(transaction.fullPath).toBe('/variables/server/42');
    expect(transaction.id).toBe('POST (201) /variables/server/42');
});

test('rewriteTransactionRequestUriResourceId() rewrites the resource id with the fixture id when the fixture exists', () => {
    const fixtureStore = new FixtureStore();
    fixtureStore.put('server', { id: '42' });
    const transactionUtils = new TransactionUtils(fixtureStore, new Logger(() => {}));
    const hook = transactionUtils.rewriteTransactionRequestUriResourceId(['server']);
    const transaction = makeTransaction('/variables/server/4');

    hook(transaction);

    expect(transaction.fail).toBe(false);
    expect(transaction.fullPath).toBe('/variables/server/42');
    expect(transaction.id).toBe('POST (201) /variables/server/42');
});
